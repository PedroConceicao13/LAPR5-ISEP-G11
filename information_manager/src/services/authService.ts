import IAuthService from "./IServices/IAuthService";
import { Inject, Service } from "typedi";
import config from "../../config";
import IUserRepo from "./IRepos/IUserRepo";
import { IUserDTO } from "../dto/IUserDTO";
import { Result } from "../core/logic/Result";
import { User } from "../domain/user/user";
import { UserMap } from "../mappers/UserMap";
import {UserRole} from "../domain/user/userRole";

@Service()
export default class AuthService implements IAuthService {
  constructor(
    @Inject(config.repos.user.name) private userRepo: IUserRepo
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

      let userDTOResult = UserMap.toDTO(createdUser);
      return Result.ok<IUserDTO>(userDTOResult);
    } catch (e) {
      return Result.fail<IUserDTO>(e);
    }
  }

  public getRoles() {
    // get all roles from enum and remove USER role
    return Object.values(UserRole).filter((item) => {
      return isNaN(Number(item)) && item !== UserRole.USER.toString();
    });
  }


  // private generateToken(user: User) {
  //   const today = new Date();
  //   const exp = new Date(today);
  //   exp.setDate(today.getDate() + 60);
  //
  //   return jwt.sign(
  //     {
  //       id: user.id.toString()
  //     },
  //     config.jwtSecret,
  //   );
  // }
}
