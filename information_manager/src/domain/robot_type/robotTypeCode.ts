import { ValueObject } from "../../core/domain/ValueObject";

interface RobotTypeCodeProps {
  value: string;
}

export class RobotTypeCode extends ValueObject<RobotTypeCodeProps> {
  private constructor(props: RobotTypeCodeProps) {
    super(props);
  }

  public static valueOf(value: string): RobotTypeCode {
    value = value?.trim();
    if (!value) throw new Error("Code cannot be empty");
    if (value.length > 25) throw new Error("Code cannot be longer than 25 characters");
    if (!/^\w+$/.test(value)) throw new Error("Code can only contain alphanumeric characters");

    return new RobotTypeCode({ value });
  }

  get value(): string {
    return this.props.value;
  }
}
