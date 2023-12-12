import { Guard } from "../../core/logic/Guard";
import { Result } from "../../core/logic/Result";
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

  public static create(nif: string): Result<UserNIF> {
    const guardResult = Guard.againstNullOrUndefined(nif, "nif");
    if (!guardResult.succeeded) return Result.fail<UserNIF>(guardResult.message);
    nif = nif.trim();
    if (nif.length !== 9) return Result.fail<UserNIF>("NIF must have 9 digits");

    return Result.ok<UserNIF>(new UserNIF({ value: nif }));
  }

  private static isValid(nif: string): boolean {
    if (nif.length !== 9) return false;
    return nif.startsWith("1") || nif.startsWith("2") || nif.startsWith("3") || nif.startsWith("45");
  }
}
