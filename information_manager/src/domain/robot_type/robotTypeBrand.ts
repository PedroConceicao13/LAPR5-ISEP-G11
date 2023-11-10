import { ValueObject } from "../../core/domain/ValueObject";

interface RobotTypeBrandProps {
  value: string;
}

export class RobotTypeBrand extends ValueObject<RobotTypeBrandProps> {
  private constructor (props: RobotTypeBrandProps) {
    super(props);
  }

  public static valueOf (value: string) {
    value = value?.trim();
    if (!value) throw new Error("Lift brand cannot be empty");
    if (value.length > 50) throw new Error("Lift brand cannot be longer than 50 characters");

    return new RobotTypeBrand({ value: value });
  }

  get value (): string {
    return this.props.value;
  }
}
