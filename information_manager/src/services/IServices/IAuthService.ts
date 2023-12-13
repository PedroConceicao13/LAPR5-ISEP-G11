import { IUserDTO } from "../../dto/IUserDTO";
import { Result } from "../../core/logic/Result";

export default interface IAuthService {
  register(userDTO: IUserDTO): Promise<Result<IUserDTO>>;
  getRoles(): string[];
}
