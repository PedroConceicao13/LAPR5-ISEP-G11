import { ValueObject } from "../../core/domain/ValueObject";
import { Guard } from "../../core/logic/Guard";
import * as argon2 from "argon2";

interface UserPasswordProps {
  value: string;
}

export class UserPassword extends ValueObject<UserPasswordProps> {

  get value(): string {
    return this.props.value;
  }

  private constructor(props) {
    super(props);
  }

  /**
   * @method verifyPassword
   * @desc Compares as plain-text and hashed password.
   */
  public async verifyPassword(plainTextPassword: string): Promise<boolean> {
    return await argon2.verify(this.props.value, plainTextPassword);
  }

  /**
   * Checks if the password meets the minimum requirements.
   *
   * Minimum requirements:
   *  - 10 characters minimum (length)
   *  - 1 uppercase letter
   *  - 1 lowercase letter
   *  - 1 digit
   *  - 1 special character
   */
  private static isValid(value: string): boolean {
    const guardResult = Guard.againstNullOrUndefined(value, "Password");
    if (!guardResult.succeeded) throw new Error(guardResult.message);
    const regex = /^(?=.*\d)(?=.*[!@#$%^&*()-=_+{};':"\\|,.<>/?])(?=.*[a-z])(?=.*[A-Z]).{10,}$/;
    return regex.test(value);
  }

  public static async valueOf(value: string): Promise<UserPassword> {
    if (!this.isValid(value)) throw new Error("Password doesnt meet criteria:\n\t- 1 uppercase\n\t- 1 lowercase\n\t- 1 digit\n\t- 1 symbol\n\t- 10 chars min].");


    // If password is already hashed, return it
    if (value.startsWith("$argon2")) return new UserPassword({ value });


    // Hash password
    const hashed = await argon2.hash(value);

    return new UserPassword({ value: hashed });
  }
}
