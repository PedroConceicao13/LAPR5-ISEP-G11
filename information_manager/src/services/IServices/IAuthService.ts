import { IUserDTO } from "../../dto/IUserDTO";
import { Result } from "../../core/logic/Result";
import { UserRole } from "../../domain/user/userRole";
import {ISignupRequestDTO} from "../../dto/ISignupRequestDTO";

export default interface IAuthService {
  register(userDTO: IUserDTO): Promise<Result<IUserDTO>>;
  getRoles(): [string, UserRole][];
  signup(signupRequest: ISignupRequestDTO): Promise<Result<ISignupRequestDTO>>;
  login(email: string, password: string): Promise<Result<string>>;
}
