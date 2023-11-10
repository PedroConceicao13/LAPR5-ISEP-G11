import { ValueObject } from "../../core/domain/ValueObject";

interface LiftCodeProps {
  value: string;
}

export class LiftCode extends ValueObject<LiftCodeProps> {
  private constructor(props: LiftCodeProps) {
    super(props);
  }

  public static valueOf(value: string): LiftCode {
    value = value?.trim();
    if (!value) throw new Error("Lift code cannot be empty");
    if (value.length > 5) throw new Error("Lift code must be 5 characters or less");

    return new LiftCode({ value });
  }

  get value(): string {
    return this.props.value;
  }
}
