import {AggregateRoot} from "../../core/domain/AggregateRoot";
import {UniqueEntityID} from "../../core/domain/UniqueEntityID";
import {Result} from "../../core/logic/Result";
import {UserEmail} from "./userEmail";
import {UserPhoneNumber} from "./userPhoneNumber";
import {UserNIF} from "./userNIF";
import {IUserDTO} from "../../dto/IUserDTO";
import {UserRole} from "./userRole";
import {UserName} from "./userName";

interface UserProps {
  name: UserName;
  email: UserEmail;
  phone: UserPhoneNumber;
  nif?: UserNIF;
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
    return this.props.nif?.value;
  }

  get role(): string {
    return this.props.role;
  }

  set phone(value: string) {
    this.props.phone = UserPhoneNumber.valueOf(value);
  }

  set nif(value: string) {
    this.props.nif = UserNIF.valueOf(value);
  }

  private constructor(props: UserProps, id?: UniqueEntityID) {
    super(props, id);
  }

  public static async create(props: IUserDTO, id?: UniqueEntityID): Promise<Result<User>> {
    try {
      if (!props) return Result.fail<User>("User props must be defined");

      const role = UserRole[props.role];

      // If role is user, nif is required
      if (role === UserRole.USER && !props.nif) return Result.fail<User>("NIF is required for users");

      const user = new User({
        name: UserName.valueOf(props.firstName, props.lastName),
        email: UserEmail.valueOf(props.email),
        phone: UserPhoneNumber.valueOf(props.phone),
        nif: props.nif ? UserNIF.valueOf(props.nif) : null,
        role: role
      }, id);

      return Result.ok<User>(user);
    } catch (e) {
      return Result.fail<User>(e);
    }
  }

  public editData(userData: IUserDTO): Result<User> {
    try {
      if (!userData) return Result.fail<User>("User data must be defined");

      if (userData.firstName || userData.lastName) {
        const firstName = (userData.firstName ?? "").trim() || this.firstName;
        const lastName = (userData.lastName ?? "").trim() || this.lastName;
        this.changeName(firstName, lastName);
      }
      if (userData.phone) this.phone = userData.phone;
      if (userData.nif && this.role == UserRole.USER) this.nif = userData.nif;

      return Result.ok<User>(this);
    } catch (e) {
      return Result.fail<User>(e);
    }
  }

  private changeName(firstName: string, lastName: string): void {
    this.props.name = UserName.valueOf(firstName, lastName);
  }
}
