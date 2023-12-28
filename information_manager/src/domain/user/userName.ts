import {ValueObject} from "../../core/domain/ValueObject";

interface UserNameProps {
  firstName: string;
  lastName: string;
}

export class UserName extends ValueObject<UserNameProps> {
  get firstName(): string {
    return this.props.firstName;
  }

  get lastName(): string {
    return this.props.lastName;
  }

  set firstName(value: string) {
    if (!value.trim()) throw new Error("First name is required");
    this.props.firstName = value;
  }

  set lastName(value: string) {
    if (!value.trim()) throw new Error("Last name is required");
    this.props.lastName = value;
  }

  private constructor(props: UserNameProps) {
    super(props);
  }

  public static valueOf(firstName: string, lastName: string): UserName {
    if (!firstName.trim()) throw new Error("First name is required");
    if (!lastName.trim()) throw new Error("Last name is required");

    return new UserName({firstName, lastName});
  }
}
