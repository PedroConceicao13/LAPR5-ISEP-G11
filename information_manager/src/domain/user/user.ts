import { AggregateRoot } from "../../core/domain/AggregateRoot";
import { UniqueEntityID } from "../../core/domain/UniqueEntityID";
import { Result } from "../../core/logic/Result";
import { UserEmail } from "./userEmail";
import { UserPassword } from "./userPassword";
import { UserPhoneNumber } from "./userPhoneNumber";
import { UserNIF } from "./userNIF";
import { IUserDTO } from "../../dto/IUserDTO";
import { UserRole } from "./userRole";

interface UserProps {
  firstName: string;
  lastName: string;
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
    return this.props.firstName;
  }

  get lastName(): string {
    return this.props.lastName;
  }

  get email(): UserEmail {
    return this.props.email;
  }

  get phone(): UserPhoneNumber {
    return this.props.phone;
  }

  get nif(): UserNIF {
    return this.props.nif;
  }

  get password(): UserPassword {
    return this.props.password;
  }

  get role(): UserRole {
    return this.props.role;
  }

  private constructor(props: UserProps, id?: UniqueEntityID) {
    super(props, id);
  }

  public static async create(props: IUserDTO, id?: UniqueEntityID): Promise<Result<User>> {
    try {
      if (!props) return Result.fail<User>("User props must be defined");

      if (!props.firstName.trim()) return Result.fail<User>("First name is required");
      if (!props.lastName.trim()) return Result.fail<User>("Last name is required");

      // Check if role is valid
      if (!Object.values(UserRole).map((role) => role.toString()).includes(props.role)) return Result.fail<User>("Invalid role");

      // If role is user, nif is required
      if (props.role === UserRole.USER && !props.nif) return Result.fail<User>("NIF is required for users");


      const user = new User({
        firstName: props.firstName,
        lastName: props.lastName,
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
}
