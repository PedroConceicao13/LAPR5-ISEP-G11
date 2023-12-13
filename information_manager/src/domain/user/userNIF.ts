import { Guard } from "../../core/logic/Guard";
import { ValueObject } from "../../core/domain/ValueObject";

interface UserNIFProps {
  value: string;
}

export class UserNIF extends ValueObject<UserNIFProps> {
  get value(): string {
    return this.props.value;
  }

  private constructor(props: UserNIFProps) {
    super(props);
  }

  public static valueOf(nif: string): UserNIF {
    const guardResult = Guard.againstNullOrUndefined(nif, "nif");
    if (!guardResult.succeeded) throw new Error(guardResult.message);
    nif = nif.trim();
    if (!this.isValid(nif)) throw new Error("NIF must have 9 digits and start with 1, 2, 3 or 45");

    return new UserNIF({ value: nif });
  }

  private static isValid(nif: string): boolean {
    if (nif.length !== 9) return false;
    return nif.startsWith("1") || nif.startsWith("2") || nif.startsWith("3") || nif.startsWith("45");
  }
}
