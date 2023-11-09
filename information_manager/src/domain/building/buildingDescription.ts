import { ValueObject } from "../../core/domain/ValueObject";

interface BuildingDescriptionProps {
  value: string;
}

export class BuildingDescription extends ValueObject<BuildingDescriptionProps> {
  private constructor(props: BuildingDescriptionProps) {
    super(props);
  }

  public static valueOf(value: string): BuildingDescription {
    value = value?.trim();
    if (!value) return new BuildingDescription({ value: "" });
    if (value.length > 255) throw new Error("Description cannot be longer than 255 characters");

    return new BuildingDescription({ value });
  }

  get value(): string {
    return this.props.value;
  }
}
