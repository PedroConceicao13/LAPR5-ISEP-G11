import { AggregateRoot } from "../../core/domain/AggregateRoot";
import { UniqueEntityID } from "../../core/domain/UniqueEntityID";
import { Result } from "../../core/logic/Result";
import { UserEmail } from "./userEmail";
import { UserPassword } from "./userPassword";
import { UserPhoneNumber } from "./userPhoneNumber";
import { UserNIF } from "./userNIF";
import { IUserDTO } from "../../dto/IUserDTO";
import { UserRole } from "./userRole";
import {UserName} from "./userName";

interface UserProps {
  name: UserName;
  email: UserEmail;
  phone: UserPhoneNumber;
  nif?: UserNIF;
  password: UserPassword;
  role: UserRole;
}

export class User extends AggregateRoot<UserProps> {
  get id(): UniqueEntityID {
    return this._id;
  }

  get firstName(): string {
    return this.props.name.firstName;
  }

  get lastName(): string {
    return this.props.name.lastName;
  }

  get email(): string {
    return this.props.email.value;
  }

  get phone(): string {
    return this.props.phone.value;
  }

  get nif(): string {
    return this.props.nif.value;
  }

  get password(): string {
    return this.props.password.value;
  }

  get role(): string {
    return this.props.role;
  }

  private constructor(props: UserProps, id?: UniqueEntityID) {
    super(props, id);
  }

  public static async create(props: IUserDTO, id?: UniqueEntityID): Promise<Result<User>> {
    try {
      if (!props) return Result.fail<User>("User props must be defined");

      // If role is user, nif is required
      if (props.role === UserRole.USER && !props.nif) return Result.fail<User>("NIF is required for users");

      const user = new User({
        name: UserName.valueOf(props.firstName, props.lastName),
        email: UserEmail.valueOf(props.email),
        phone: UserPhoneNumber.valueOf(props.phone),
        nif: props.nif ? UserNIF.valueOf(props.nif) : null,
        password: await UserPassword.valueOf(props.password),
        role: UserRole[props.role]
      }, id);

      return Result.ok<User>(user);
    } catch (e) {
      return Result.fail<User>(e.message);
    }
  }

  // TODO: uncomment this when login is implemented
  // public async verifyPassword(password: string): Promise<boolean> {
  //   return await this.props.password.verifyPassword(password);
  // }
}
