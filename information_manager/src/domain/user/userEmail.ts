import { ValueObject } from "../../core/domain/ValueObject";
import { Guard } from "../../core/logic/Guard";
import config from "../../../config";

interface UserEmailProps {
  value: string;
}

export class UserEmail extends ValueObject<UserEmailProps> {
  get value(): string {
    return this.props.value;
  }

  private constructor(props: UserEmailProps) {
    super(props);
  }

  public static valueOf(email: string): UserEmail {
    const guardResult = Guard.againstNullOrUndefined(email, "email");
    if (!guardResult.succeeded) throw new Error(guardResult.message);
    email = email.toLowerCase().trim();
    if (email.indexOf("@") == -1) throw new Error("Email is not valid");
    if (!email.endsWith(config.emailDomain)) throw new Error("Email must be from ISEP");

    return new UserEmail({ value: email });
  }
}
