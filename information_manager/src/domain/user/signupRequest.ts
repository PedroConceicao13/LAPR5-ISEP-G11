import {UserPassword} from "./userPassword";
import {AggregateRoot} from "../../core/domain/AggregateRoot";
import {UniqueEntityID} from "../../core/domain/UniqueEntityID";
import {UserEmail} from "./userEmail";
import {UserPhoneNumber} from "./userPhoneNumber";
import {UserNIF} from "./userNIF";
import {UserName} from "./userName";
import {Result} from "../../core/logic/Result";
import {ISignupRequestDTO} from "../../dto/ISignupRequestDTO";

interface SignupRequestProps {
  name: UserName;
  email: UserEmail;
  phone: UserPhoneNumber;
  nif: UserNIF;
  password: string;
  // role is always "user" for signup requests
}

export class SignupRequest extends AggregateRoot<SignupRequestProps> {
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

  get password(): string {
    return this.props.password;
  }

  get nif(): string {
    return this.props.nif.value;
  }

  constructor(props: SignupRequestProps, id?: UniqueEntityID) {
    super(props, id);
  }

  public static async create(props: ISignupRequestDTO, id?: UniqueEntityID): Promise<Result<SignupRequest>> {
    try {
      if (!props) return Result.fail<SignupRequest>("SignupRequest props must be defined");

      // validate password
      await UserPassword.valueOf(props.password);

      const request = new SignupRequest({
        name: UserName.valueOf(props.firstName, props.lastName),
        email: UserEmail.valueOf(props.email),
        phone: UserPhoneNumber.valueOf(props.phone),
        nif: UserNIF.valueOf(props.nif),
        password: props.password
      }, id);

      return Result.ok<SignupRequest>(request);
    } catch (error) {
      return Result.fail<SignupRequest>(error.message);
    }
  }
}
