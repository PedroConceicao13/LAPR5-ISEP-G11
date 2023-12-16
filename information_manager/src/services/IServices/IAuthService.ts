import { IUserDTO } from "../../dto/IUserDTO";
import { Result } from "../../core/logic/Result";
import { UserRole } from "../../domain/user/userRole";

export default interface IAuthService {
  register(userDTO: IUserDTO): Promise<Result<IUserDTO>>;
  getRoles(): [string, UserRole][];
  signup(signupRequest: ISignupRequestDTO): Promise<Result<ISignupRequestDTO>>;
}
