import { Mapper } from "../core/infra/Mapper";

import { IUserDTO } from "../dto/IUserDTO";

import { User } from "../domain/user/user";
import { UniqueEntityID } from "../core/domain/UniqueEntityID";
import { UserRole } from "../domain/user/userRole";

export class UserMap extends Mapper<User> {

  public static toDTO(user: User): IUserDTO {
    if (user == null) return null;

    return {
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
      phone: user.phone,
      nif: user.nif,
      password: "",
      role: user.role
    } as IUserDTO;
  }

  public static async toDomain(raw: any): Promise<User> {
    if (raw == null) return null;
    const userOrError = await User.create({
      firstName: raw.firstName,
      lastName: raw.lastName,
      email: raw.email,
      phone: raw.phone,
      nif: raw.nif,
      password: raw.password,
      role: raw.role
    }, new UniqueEntityID(raw.domainId));

    if (userOrError.isFailure) console.log(userOrError.error);

    return userOrError.isSuccess ? userOrError.getValue() : null;
  }

  public static toPersistence(user: User): any {
    if (user == null) return null;

    return {
      domainId: user.id.toString(),
      email: user.email,
      password: user.password,
      firstName: user.firstName,
      lastName: user.lastName,
      phone: user.phone,
      nif: user.nif ? user.nif : null,
      role: Object.keys(UserRole).find((key) => UserRole[key] === user.role)
    };
  }
}
