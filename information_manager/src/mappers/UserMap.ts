import { Mapper } from "../core/infra/Mapper";

import { IUserDTO } from "../dto/IUserDTO";

import { User } from "../domain/user/user";
import { UniqueEntityID } from "../core/domain/UniqueEntityID";

export class UserMap extends Mapper<User> {

  public static toDTO(user: User): IUserDTO {
    if (user == null) return null;

    return {
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email.value,
      phone: user.phone.value,
      nif: user.nif?.value,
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

    userOrError.isFailure ? console.log(userOrError.error) : "";

    return userOrError.isSuccess ? userOrError.getValue() : null;
  }

  public static toPersistence(user: User): any {
    if (user == null) return null;

    return {
      domainId: user.id.toString(),
      email: user.email.value,
      password: user.password.value,
      firstName: user.firstName,
      lastName: user.lastName,
      phone: user.phone.value,
      nif: user.nif ? user.nif.value : null,
      role: user.role
    };
  }
}
