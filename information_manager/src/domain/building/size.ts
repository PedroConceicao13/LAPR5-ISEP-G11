import { ValueObject } from "../../core/domain/ValueObject";

interface SizeProps {
  value: number;
}

export class Size extends ValueObject<SizeProps> {
  private constructor(props: SizeProps) {
    super(props);
  }

  public static valueOf(value: number): Size {
    if (value < 0) throw new Error("Size cannot be negative");
    if (value == 0) throw new Error("Size cannot be zero");

    return new Size({ value });
  }

  public value(): number {
    return this.props.value;
  }
}
