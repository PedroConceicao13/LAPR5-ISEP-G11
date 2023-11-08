import { ValueObject } from "../../core/domain/ValueObject";

interface BuildingDescriptionProps {
  value: string;
}

export class BuildingDescription extends ValueObject<BuildingDescriptionProps> {
  private constructor(props: BuildingDescriptionProps) {
    super(props);
  }

  public static valueOf(value: string): BuildingDescription {
    if (value?.length > 255) throw new Error("Building description cannot be longer than 255 characters");

    return new BuildingDescription({ value });
  }

  public value(): string {
    return this.props.value;
  }
}
