import { ValueObject } from "../../core/domain/ValueObject";

interface BuildingNameProps {
  value: string;
}

// optional
export class BuildingName extends ValueObject<BuildingNameProps> {
  private constructor (props: BuildingNameProps) {
    super(props);
  }

  public static valueOf (value: string): BuildingName {
    if (value?.length > 50) throw new Error("Building name cannot be longer than 50 characters");

    return new BuildingName({ value });
  }

  public value (): string {
    return this.props.value;
  }
}
