import {UserName} from "./userName";
import {UserEmail} from "./userEmail";
import {RegistryStatus} from "./registryStatus";
import {UniqueEntityID} from "../../core/domain/UniqueEntityID";
import {AggregateRoot} from "../../core/domain/AggregateRoot";
import {Result} from "../../core/logic/Result";
import ISignupRequestRegistryDTO from "../../dto/ISignupRequestRegistryDTO";

interface SignupRequestRegistryProps {
  name: UserName;
  email: UserEmail;
  reason: string;
  status: RegistryStatus;
}

export class SignupRequestRegistry extends AggregateRoot<SignupRequestRegistryProps> {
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

  get reason(): string {
    return this.props.reason;
  }

  get status(): RegistryStatus {
    return this.props.status;
  }

  constructor(props: SignupRequestRegistryProps, id?: UniqueEntityID) {
    super(props, id);
  }

  public static create(props: ISignupRequestRegistryDTO, id?: UniqueEntityID): Result<SignupRequestRegistry> {
    try {
      if (!props) return Result.fail<SignupRequestRegistry>("SignupRequestRegistry props must be defined");

      if (!props.reason || props.reason.trim() === "") return Result.fail<SignupRequestRegistry>("Reason must be defined");
      if (!Object.values(RegistryStatus).includes(props.status)) return Result.fail<SignupRequestRegistry>("Status is not valid");

      const registry = new SignupRequestRegistry({
        name: UserName.valueOf(props.firstName, props.lastName),
        email: UserEmail.valueOf(props.email),
        reason: props.reason,
        status: props.status,
      }, id);

      return Result.ok<SignupRequestRegistry>(registry);
    } catch (e) {
      return Result.fail<SignupRequestRegistry>(e);
    }
  }
}
