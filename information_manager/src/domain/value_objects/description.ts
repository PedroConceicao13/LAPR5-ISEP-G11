import { ValueObject } from "../../core/domain/ValueObject";

interface DescriptionProps {
  value: string;
}

// the global description has a 250-character limit
export class Description extends ValueObject<DescriptionProps> {
  private constructor(props: DescriptionProps) {
    super(props);
  }

  public static valueOf(value: string): Description {
    value = value?.trim();
    if (!value) return new Description({ value: '' });
    if (value.length > 250) throw new Error("Description must be 250 characters or less");

    return new Description({ value });
  }

  get value(): string {
    return this.props.value;
  }
}
