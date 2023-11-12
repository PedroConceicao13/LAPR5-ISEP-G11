import { AggregateRoot } from "../../core/domain/AggregateRoot";
import { UniqueEntityID } from "../../core/domain/UniqueEntityID";

import { Result } from "../../core/logic/Result";

import IFloorDTO from "../../dto/IFloorDTO";
import { BuildingCode } from "../building/buildingCode";
import { Size } from "../value_objects/size";
import { FloorNumber } from "./floorNumber";
import { Description } from "../value_objects/description";


interface FloorProps {
  floorNumber: FloorNumber;
  length: Size;
  width: Size;
  buildingCode: BuildingCode;
  description?: Description;
}

export class Floor extends AggregateRoot<FloorProps> {
  get domain_id(): UniqueEntityID {
    return this._id;
  }

  get floorNumber(): number {
    return this.props.floorNumber.value;
  }

  private set floorNumber(value: number) {
    this.props.floorNumber = FloorNumber.valueOf(value);
  }

  get length(): number {
    return this.props.length.value;
  }

  private set length(value: number) {
    this.props.length = Size.valueOf(value);
  }

  get width(): number {
    return this.props.width.value;
  }

  private set width(value: number) {
    this.props.width = Size.valueOf(value);
  }

  get buildingCode(): string {
    return this.props.buildingCode.value;
  }

  get description(): string {
    return this.props.description.value;
  }

  private set description(value: string) {
    this.props.description = Description.valueOf(value);
  }

  private constructor(props: FloorProps, id?: UniqueEntityID) {
    super(props, id);
  }

  public static create(floorDTO: IFloorDTO, id?: UniqueEntityID): Result<Floor> {
    try {
      const floor = new Floor({
        floorNumber: FloorNumber.valueOf(floorDTO.floorNumber),
        length: Size.valueOf(floorDTO.length),
        width: Size.valueOf(floorDTO.width),
        buildingCode: BuildingCode.valueOf(floorDTO.buildingCode),
        description: Description.valueOf(floorDTO.description)
      }, id);

      return Result.ok<Floor>(floor);
    } catch (err) {
      return Result.fail<Floor>(err);
    }
  }

  public edit(floorDTO: IFloorDTO): Result<Floor> {
    try {
      if (floorDTO.floorNumber != null) this.floorNumber = floorDTO.floorNumber;
      if (floorDTO.length != null) this.length = floorDTO.length;
      if (floorDTO.width != null) this.width = floorDTO.width;
      if (floorDTO.description != null) this.description = floorDTO.description;
      return Result.ok<Floor>(this);
    } catch (e) {
      return Result.fail<Floor>(e);
    }
  }
}
