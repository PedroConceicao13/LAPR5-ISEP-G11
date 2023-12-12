import { Mapper } from "../core/infra/Mapper";

import { IUserDTO } from "../dto/IUserDTO";

import { User } from "../domain/user/user";
import { UniqueEntityID } from "../core/domain/UniqueEntityID";

import { UserEmail } from "../domain/user/userEmail";
import { UserPassword } from "../domain/user/userPassword";
import { UserPhoneNumber } from "../domain/user/userPhoneNumber";
import { UserNIF } from "../domain/user/userNIF";

export class UserMap extends Mapper<User> {

  public static toDTO(user: User): IUserDTO {
    return {
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email.value,
      phone: user.phone.value,
      nif: user.nif.value,
      password: "",
      role: user.role
    } as IUserDTO;
  }

  public static async toDomain(raw: any): Promise<User> {
    const userOrError = User.create({
      firstName: raw.firstName,
      lastName: raw.lastName,
      email: UserEmail.create(raw.email).getValue(),
      phone: UserPhoneNumber.create(raw.phone).getValue(),
      nif: raw.nif ? UserNIF.create(raw.nif).getValue() : null,
      password: UserPassword.create({ value: raw.password, hashed: true }).getValue(),
      role: raw.role
    }, new UniqueEntityID(raw.domainId));

    userOrError.isFailure ? console.log(userOrError.error) : "";

    return userOrError.isSuccess ? userOrError.getValue() : null;
  }

  public static toPersistence(user: User): any {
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
