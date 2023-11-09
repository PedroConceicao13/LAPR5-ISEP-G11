import { AggregateRoot } from "../../core/domain/AggregateRoot";
import { UniqueEntityID } from "../../core/domain/UniqueEntityID";

import { Result } from "../../core/logic/Result";

import IBuildingDTO from "../../dto/IBuildingDTO";
import { BuildingCode } from "./buildingCode";
import { BuildingName } from "./buildingName";
import { BuildingDescription } from "./buildingDescription";
import { Size } from "../value_objects/size";

interface BuildingProps {
  buildingCode: BuildingCode;
  name?: BuildingName;
  maxLength: Size;
  maxWidth: Size;
  description?: BuildingDescription;
}

export class Building extends AggregateRoot<BuildingProps> {
  get id(): UniqueEntityID {
    return this._id;
  }

  get buildingCode(): string {
    return this.props.buildingCode.value;
  }

  set buildingCode(value: string) {
    this.props.buildingCode = BuildingCode.valueOf(value);
  }

  get name(): string {
    return this.props.name.value;
  }

  set name(value: string) {
    this.props.name = BuildingName.valueOf(value);
  }

  get maxLength(): number {
    return this.props.maxLength.value;
  }

  set maxLength(value: number) {
    this.props.maxLength = Size.valueOf(value);
  }

  get maxWidth(): number {
    return this.props.maxWidth.value;
  }

  set maxWidth(value: number) {
    this.props.maxWidth = Size.valueOf(value);
  }

  get description(): string {
    return this.props.description.value;
  }

  set description(value: string) {
    this.props.description = BuildingDescription.valueOf(value);
  }

  private constructor(props: BuildingProps, id?: UniqueEntityID) {
    super(props, id);
  }

  public static create(buildingDTO: IBuildingDTO, id?: UniqueEntityID): Result<Building> {
    try {
      const building = new Building({
        buildingCode: BuildingCode.valueOf(buildingDTO.buildingCode),
        name: BuildingName.valueOf(buildingDTO.name),
        maxLength: Size.valueOf(buildingDTO.maxLength),
        maxWidth: Size.valueOf(buildingDTO.maxWidth),
        description: BuildingDescription.valueOf(buildingDTO.description)
      }, id);

      return Result.ok<Building>(building);
    } catch (err) {
      return Result.fail<Building>(err);
    }
  }

  public edit(buildingDTO: IBuildingDTO): Result<Building> {
    try {
      if (buildingDTO.name != null) this.name = buildingDTO.name;
      if (buildingDTO.maxLength != null) this.maxLength = buildingDTO.maxLength;
      if (buildingDTO.maxWidth != null) this.maxWidth = buildingDTO.maxWidth;
      if (buildingDTO.description != null) this.description = buildingDTO.description;

      return Result.ok<Building>(this);
    } catch (e) {
      return Result.fail<Building>(e);
    }
  }
}
