import IAuthService from "./IServices/IAuthService";
import {Inject, Service} from "typedi";
import config from "../../config";
import IUserRepo from "./IRepos/IUserRepo";
import {IUserDTO} from "../dto/IUserDTO";
import {Result} from "../core/logic/Result";
import {User} from "../domain/user/user";
import {UserMap} from "../mappers/UserMap";
import {UserRole} from "../domain/user/userRole";
import ISignupRequestRepo from "./IRepos/ISignupRequestRepo";
import {SignupRequest} from "../domain/user/signupRequest";
import {SignupRequestMap} from "../mappers/SignupRequestMap";
import {ISignupRequestDTO} from "../dto/ISignupRequestDTO";
import {UserPassword} from "../domain/user/userPassword";
const axios = require('axios');

@Service()
export default class AuthService implements IAuthService {
  constructor(
    @Inject(config.repos.user.name) private userRepo: IUserRepo,
    @Inject(config.repos.signupRequest.name) private signupRequestRepo: ISignupRequestRepo
  ) {
  }

  public async register(userDTO: IUserDTO): Promise<Result<IUserDTO>> {
    try {
      // check if user already exists
      const user = await this.userRepo.findByEmail(userDTO.email);
      if (user !== null) return Result.fail("User already exists");

      // check password requirements
      await UserPassword.valueOf(userDTO.password);

      // create user
      const userOrError = await User.create(userDTO);
      if (userOrError.isFailure) return Result.fail(userOrError.errorValue());

      const createdUser = userOrError.getValue();

      await this.userRepo.save(createdUser);

      return Result.ok<IUserDTO>(UserMap.toDTO(createdUser));
    } catch (e) {
      return Result.fail<IUserDTO>(e.message);
    }
  }

  public getRoles() {
    // get all roles from enum and remove USER role
    return Object.entries(UserRole).filter((item) => {
      return item[1] !== UserRole.USER.toString();
    });
  }

  public async signup(signupRequest: ISignupRequestDTO): Promise<Result<ISignupRequestDTO>> {
    try {
      // check if user already exists
      const user = await this.userRepo.findByEmail(signupRequest.email);
      if (user !== null) return Result.fail("User already exists");

      // check if request already exists
      const request = await this.signupRequestRepo.findByEmail(signupRequest.email);
      if (request !== null) return Result.fail("Request already exists");

      // create request
      const requestOrError = await SignupRequest.create(signupRequest);
      if (requestOrError.isFailure) return Result.fail(requestOrError.errorValue());

      const createdRequest = requestOrError.getValue();

      await this.signupRequestRepo.save(createdRequest);

      return Result.ok(SignupRequestMap.toDTO(createdRequest));
    } catch (e) {
      return Result.fail<ISignupRequestDTO>(e);
    }
  }

  public async profile(email: string): Promise<Result<IUserDTO>> {
    try {
      const user = await this.userRepo.findByEmail(email);
      if (user === null) return Result.fail("User not found");

      return Result.ok<IUserDTO>(UserMap.toDTO(user));
    } catch (e) {
      return Result.fail<IUserDTO>(e);
    }
  }

  public async deleteAccount(email: string, auth0UserId: string): Promise<Result<IUserDTO>> {
    try {
      const user = await this.userRepo.findByEmail(email);
      if (user === null) return Result.fail("User not found");

      //FIXME: add transaction

      // send delete to auth0 service
      const auth0Response = await this.deleteAuth0Account(auth0UserId);
      if (auth0Response.isFailure) return Result.fail<IUserDTO>(auth0Response.errorValue());

      await this.userRepo.delete(user.id.toString());

      return Result.ok<IUserDTO>(UserMap.toDTO(user));
    } catch (e) {
      return Result.fail<IUserDTO>(e);
    }
  }

  private async deleteAuth0Account(auth0UserId: string): Promise<Result<IUserDTO>> {
    try {
      const token = await this.getAuth0ApiToken();
      if (token.isFailure) return Result.fail<IUserDTO>(token.errorValue());

      // send delete to auth0 service
      const response = await axios.delete(`https://${config.auth0_domain}/api/v2/users/${auth0UserId}`, {
        headers: {
          'Authorization': `Bearer ${token.getValue()}`,
          'Content-Type': 'application/json'
        }
      });

      return Result.ok<IUserDTO>(UserMap.toDTO(response));
    } catch (e) {
      return Result.fail<IUserDTO>(e);
    }
  }

  public async superUserLogin(password: string): Promise<Result<IUserDTO>> {
    try {
      const response = await axios.post(`https://${config.auth0_domain}/oauth/token`, {
        grant_type: 'password',
        username: 'super@isep.ipp.pt',
        password: password,
        audience: `https://${config.auth0_domain}/api/v2/`,
        client_id: config.auth0_client_id,
        client_secret: config.auth0_client_secret,
      });

      return Result.ok<IUserDTO>(response.data.access_token);
    } catch (e) {
      console.log(e);
      return Result.fail<IUserDTO>(e);
    }
  }

  private async getAuth0ApiToken(): Promise<Result<string>> {
    try {
      const response = await axios.post(`https://${config.auth0_domain}/oauth/token`, {
        client_id: config.auth0_client_id,
        client_secret: config.auth0_client_secret,
        audience: `https://${config.auth0_domain}/api/v2/`,
        grant_type: 'client_credentials'
      });

      return Result.ok<string>(response.data.access_token);
    } catch (e) {
      return Result.fail<string>(e.response);
    }
  }

  public async editData(email: string, userData: IUserDTO): Promise<Result<IUserDTO>> {
    try {
      const user = await this.userRepo.findByEmail(email);
      if (user === null) return Result.fail("User not found");

      user.editData(userData);

      const saveResult = await this.userRepo.save(user);
      if (!saveResult) return Result.fail("Error saving user");

      return Result.ok<IUserDTO>(UserMap.toDTO(saveResult));
    } catch (e) {
      return Result.fail<IUserDTO>(e);
    }
  }
}
