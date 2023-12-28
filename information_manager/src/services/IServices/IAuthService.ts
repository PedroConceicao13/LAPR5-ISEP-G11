import { IUserDTO } from "../../dto/IUserDTO";
import { Result } from "../../core/logic/Result";
import { UserRole } from "../../domain/user/userRole";
import {ISignupRequestDTO} from "../../dto/ISignupRequestDTO";

export default interface IAuthService {
  register(userDTO: IUserDTO): Promise<Result<IUserDTO>>;
  getRoles(): [string, UserRole][];
  signup(signupRequest: ISignupRequestDTO): Promise<Result<ISignupRequestDTO>>;
  profile(email: string): Promise<Result<IUserDTO>>;
  deleteAccount(email: string, auth0UserId: string): Promise<Result<IUserDTO>>;
  superUserLogin(password: string): Promise<Result<IUserDTO>>;
  editData(email: string, userData: IUserDTO): Promise<Result<IUserDTO>>;
}
