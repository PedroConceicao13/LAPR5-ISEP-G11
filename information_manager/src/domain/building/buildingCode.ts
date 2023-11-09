import { ValueObject } from "../../core/domain/ValueObject";

interface BuildingCodeProps {
  value: string;
}

export class BuildingCode extends ValueObject<BuildingCodeProps> {
  private constructor (props: BuildingCodeProps) {
    super(props);
  }

  public static valueOf (value: string): BuildingCode {
    value = value?.trim();
    if (!value) throw new Error("Building code cannot be empty");
    if (value.length > 5) throw new Error("Building code cannot be longer than 5 characters");
    if (!/^[\w\s]+$/.test(value)) throw new Error("Building code cannot contain special characters");

    return new BuildingCode({ value });
  }

  get value (): string {
    return this.props.value;
  }
}
