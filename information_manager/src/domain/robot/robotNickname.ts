import { ValueObject } from "../../core/domain/ValueObject";

interface RobotNicknameProps {
  value: string;
}

export class RobotNickname extends ValueObject<RobotNicknameProps> {
  private constructor(props: RobotNicknameProps) {
    super(props);
  }

  public static valueOf(value: string): RobotNickname {
    value = value?.trim();
    if (!value) throw new Error("Robot nickname must be provided");
    if (value.length > 30) throw new Error("Robot nickname must be less than 30 characters long");

    return new RobotNickname({ value: value });
  }

  get value(): string {
    return this.props.value;
  }
}
