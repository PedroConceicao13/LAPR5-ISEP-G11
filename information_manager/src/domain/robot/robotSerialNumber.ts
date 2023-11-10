import { ValueObject } from "../../core/domain/ValueObject";

interface robotSerialNumberProps {
  value: string;
}

export class RobotSerialNumber extends ValueObject<robotSerialNumberProps> {
  private constructor(props: robotSerialNumberProps) {
    super(props);
  }

  public static valueOf(value: string): RobotSerialNumber {
    value = value?.trim();
    if (!value) throw new Error("Serial number cannot be empty.");
    if (value.length > 50) throw new Error("Serial number cannot be longer than 50 characters.");
    if (!/^\S+$/.test(value)) throw new Error("Serial number cannot contain spaces.");

    return new RobotSerialNumber({ value });
  }

  get value(): string {
    return this.props.value;
  }
}
