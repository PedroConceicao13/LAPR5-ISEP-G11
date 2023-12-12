import { AggregateRoot } from "../../core/domain/AggregateRoot";
import { UniqueEntityID } from "../../core/domain/UniqueEntityID";
import { Result } from "../../core/logic/Result";
import { UserEmail } from "./userEmail";
import { UserPassword } from "./userPassword";
import { Guard } from "../../core/logic/Guard";
import { UserPhoneNumber } from "./userPhoneNumber";
import { UserNIF } from "./userNIF";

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

  public static create(props: UserProps, id?: UniqueEntityID): Result<User> {
    const guardedProps = [
      { argument: props.firstName, argumentName: "First Name" },
      { argument: props.lastName, argumentName: "Last Name" },
      { argument: props.email, argumentName: "Email" },
      { argument: props.phone, argumentName: "Phone" },
      { argument: props.role, argumentName: "Role" },
      { argument: props.password, argumentName: "Password" }
    ];

    const guardResult = Guard.againstNullOrUndefinedBulk(guardedProps);
    if (!guardResult.succeeded) return Result.fail<User>(guardResult.message);

    // If role is user, nif is required
    if (props.role === UserRole.USER && !props.nif) return Result.fail<User>("NIF is required for users");

    const user = new User({
      ...props
    }, id);

    return Result.ok<User>(user);
  }
}
