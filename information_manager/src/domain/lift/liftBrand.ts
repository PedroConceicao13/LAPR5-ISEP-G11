import { ValueObject } from "../../core/domain/ValueObject";

interface LiftBrandProps {
  value: string;
}

export class LiftBrand extends ValueObject<LiftBrandProps> {
  private constructor (props: LiftBrandProps) {
    super(props);
  }

  public static valueOf (value: string) {
    value = value?.trim();
    if (!value) return new LiftBrand({ value: '' });
    if (value.length > 50) throw new Error("Lift brand cannot be longer than 50 characters");

    return new LiftBrand({ value: value });
  }

  get value (): string {
    return this.props.value;
  }
}
