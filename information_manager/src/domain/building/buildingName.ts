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
    value = value?.trim();
    if (!value) return new BuildingName({ value: '' });
    if (value.length > 50) throw new Error("Building name cannot be longer than 50 characters");
    if (!/^[\w\s]+$/.test(value)) throw new Error("Building name must be alphanumerical");

    return new BuildingName({ value });
  }

  get value (): string {
    return this.props.value;
  }
}
