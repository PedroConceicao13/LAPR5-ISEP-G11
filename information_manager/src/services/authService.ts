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
import {SignupRequestRegistry} from "../domain/user/signupRequestRegistry";
import {RegistryStatus} from "../domain/user/registryStatus";
import ISignupRequestRegistryRepo from "./IRepos/ISignupRequestRegistryRepo";
import {SignupRequestRegistryMap} from "../mappers/SignupRequestRegistryMap";
import ISignupRequestRegistryDTO from "../dto/ISignupRequestRegistryDTO";

const axios = require('axios');

@Service()
export default class AuthService implements IAuthService {
  constructor(
    @Inject(config.repos.user.name) private userRepo: IUserRepo,
    @Inject(config.repos.signupRequest.name) private signupRequestRepo: ISignupRequestRepo,
    @Inject(config.repos.signupRequestRegistry.name) private signupRequestRegistryRepo: ISignupRequestRegistryRepo,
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

  private async createAuth0Account(email: string, password: string): Promise<Result<IUserDTO>> {
    try {
      const token = await this.getAuth0ApiToken();
      if (token.isFailure) return Result.fail<IUserDTO>(token.errorValue());

      // send delete to auth0 service
      const response = await axios.post(`https://${config.auth0_domain}/api/v2/users`, {
        connection: "Username-Password-Authentication",
        email: email,
        password: password,
        email_verified: true,
        verify_email: false,
        app_metadata: {
          roles: ["USER"]
        }
      }, {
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

  public async getSignupRequests(): Promise<Result<ISignupRequestDTO[]>> {
    try {
      const signupRequests = await this.signupRequestRepo.findAll();
      if (signupRequests === null) return Result.fail("No signup requests found");

      return Result.ok<ISignupRequestDTO[]>(SignupRequestMap.listToDTO(signupRequests));
    } catch (e) {
      return Result.fail<ISignupRequestDTO[]>(e);
    }
  }

  public async evaluateSignupRequest(email: string, reason: string, state: RegistryStatus): Promise<Result<ISignupRequestRegistryDTO>> {
    try {
      const signupRequest = await this.signupRequestRepo.findByEmail(email);
      if (signupRequest === null) return Result.fail("Signup request not found");

      const user = await this.userRepo.findByEmail(signupRequest.email);
      if (user !== null) state = RegistryStatus.REJECTED; // user already exists

      if (state === RegistryStatus.APPROVED) {
        // create user
        const userOrError = await User.create({
          firstName: signupRequest.firstName,
          lastName: signupRequest.lastName,
          email: signupRequest.email,
          phone: signupRequest.phone,
          nif: signupRequest.nif,
          password: signupRequest.password,
          role: "USER"
        } as IUserDTO);
        if (userOrError.isFailure) return Result.fail(userOrError.errorValue());

        const createdUser = userOrError.getValue();

        await this.userRepo.save(createdUser);

        // create auth0 account
        const auth0CreationResult = await this.createAuth0Account(signupRequest.email, signupRequest.password);
        if (auth0CreationResult.isFailure) return Result.fail(auth0CreationResult.errorValue());
      }

      // create registry
      const registryOrError = SignupRequestRegistry.create({
        firstName: signupRequest.firstName,
        lastName: signupRequest.lastName,
        email: signupRequest.email,
        reason: reason,
        status: state
      });
      if (registryOrError.isFailure) return Result.fail(registryOrError.errorValue());

      const createdRegistry = registryOrError.getValue();


      // save a registry of the request
      await this.signupRequestRegistryRepo.save(createdRegistry);


      // delete pending signup request
      await this.signupRequestRepo.delete(signupRequest.id.toString());


      return Result.ok<ISignupRequestRegistryDTO>(SignupRequestRegistryMap.toDTO(createdRegistry));
    } catch (e) {
      return Result.fail<ISignupRequestRegistryDTO>(e.message);
    }
  }
}
