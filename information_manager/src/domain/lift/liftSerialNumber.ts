import { ValueObject } from "../../core/domain/ValueObject";

interface LiftSerialNumberProps {
  value: string;
}

export class LiftSerialNumber extends ValueObject<LiftSerialNumberProps> {
  private constructor(props: LiftSerialNumberProps) {
    super(props);
  }

  public static valueOf(value: string): LiftSerialNumber {
    value = value?.trim();
    if (!value) return new LiftSerialNumber({ value: '' });
    if (value.length > 50) throw new Error("Serial number cannot be longer than 50 characters.");
    if (!/^\S+$/.test(value)) throw new Error("Serial number cannot contain spaces.");

    return new LiftSerialNumber({ value });
  }

  get value(): string {
    return this.props.value;
  }
}
