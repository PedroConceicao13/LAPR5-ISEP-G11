import { ValueObject } from "../../core/domain/ValueObject";

interface RoomNumberProps {
  value: string;
}

export class RoomNumber extends ValueObject<RoomNumberProps> {
  private constructor(props: RoomNumberProps) {
    super(props);
  }

  public static valueOf(value: string): RoomNumber {
    value = value?.trim();
    if (!value) throw new Error("Room number cannot be empty.");
    if (value.length > 50) throw new Error("Room number cannot be longer than 50 characters.");
    if (!/^[\w\s]+$/.test(value)) throw new Error("Room number cannot contain special characters.");

    return new RoomNumber({ value });
  }

  get value(): string {
    return this.props.value;
  }
}
