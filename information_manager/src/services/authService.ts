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
import {Session} from "../domain/user/session";
import ISessionRepo from "./IRepos/ISessionRepo";

@Service()
export default class AuthService implements IAuthService {
  constructor(
    @Inject(config.repos.user.name) private userRepo: IUserRepo,
    @Inject(config.repos.signupRequest.name) private signupRequestRepo: ISignupRequestRepo,
    @Inject(config.repos.session.name) private session: ISessionRepo,
  ) {
  }

  public async register(userDTO: IUserDTO): Promise<Result<IUserDTO>> {
    try {
      // check if user already exists
      const user = await this.userRepo.findByEmail(userDTO.email);
      if (user !== null) return Result.fail("User already exists");

      // create user
      const userOrError = await User.create(userDTO);

      if (userOrError.isFailure) return Result.fail(userOrError.errorValue());


      const createdUser = userOrError.getValue();

      await this.userRepo.save(createdUser);

      return Result.ok<IUserDTO>(UserMap.toDTO(createdUser));
    } catch (e) {
      return Result.fail<IUserDTO>(e);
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

  public async login(email: string, password: string): Promise<Result<string>> {
    try {
      const user = await this.userRepo.findByEmail(email);
      if (user === null) return Result.fail("Invalid email or password");

      const passwordValid = await user.verifyPassword(password);
      if (!passwordValid) return Result.fail("Invalid email or password");

      // generate the session
      const sessionResult = Session.create({ userId: user.id.toString() });
      if (sessionResult.isFailure) return Result.fail(sessionResult.errorValue());

      const session = sessionResult.getValue();

      // save session
      await this.session.save(session);

      return Result.ok(session.token);
    } catch (e) {
      return Result.fail<string>(e);
    }
  }
}
