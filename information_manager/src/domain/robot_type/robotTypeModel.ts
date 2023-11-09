import { ValueObject } from "../../core/domain/ValueObject";

interface RobotTypeModelProps {
  value: string;
}

export class RobotTypeModel extends ValueObject<RobotTypeModelProps> {
  private constructor(props: RobotTypeModelProps) {
    super(props);
  }

  public static valueOf(value: string): RobotTypeModel {
    value = value?.trim();
    if (!value) throw new Error("Model cannot be empty");
    if (value.length > 100) throw new Error("Model cannot be longer than 100 characters");

    return new RobotTypeModel({ value });
  }

  get value(): string {
    return this.props.value;
  }
}
