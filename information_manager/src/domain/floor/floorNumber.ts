import { ValueObject } from "../../core/domain/ValueObject";
import { isInteger } from "lodash";

interface FloorNumberProps {
  value: number;
}

export class FloorNumber extends ValueObject<FloorNumberProps> {
  private constructor(props: FloorNumberProps) {
    super(props);
  }

  public static valueOf(value: number): FloorNumber {
    if (value === null || value === undefined) throw new Error("Floor number cannot be null or undefined");
    if (!isInteger(value)) throw new Error("Floor number must be an integer");

    return new FloorNumber({ value });
  }

  get value(): number {
    return this.props.value;
  }
}
