import { ValueObject } from "../../core/domain/ValueObject";

interface RobotCodeProps {
  value: string;
}

export class RobotCode extends ValueObject<RobotCodeProps> {
  private constructor(props: RobotCodeProps) {
    super(props);
  }

  public static valueOf(value: string): RobotCode {
    value = value?.trim();
    if (!value) throw new Error("Robot code must be provided");
    if (value.length > 30) throw new Error("Robot code must be less than 30 characters long");

    return new RobotCode({ value: value });
  }

  get value(): string {
    return this.props.value;
  }
}
