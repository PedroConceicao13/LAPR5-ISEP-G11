import { AggregateRoot } from "../core/domain/AggregateRoot";
import { UniqueEntityID } from "../core/domain/UniqueEntityID";

import { Result } from "../core/logic/Result";
import { FloorId } from "./floorId";

import IFloorDTO from "../dto/IFloorDTO";

import { Guard } from "../core/logic/Guard";


interface FloorProps {
  floorNumber: number;
  length: number;
  width: number;
  buildingCode: string;
  description?: string;
}

export class Floor extends AggregateRoot<FloorProps> {
  get id(): UniqueEntityID {
    return this._id;
  }

  get floorId(): FloorId {
    return new FloorId(this.id.toValue());
  }

  get floorNumber(): number {
    return this.props.floorNumber;
  }

  set floorNumber(value: number) {
    this.props.floorNumber = value;
  }

  get length(): number {
    return this.props.length;
  }

  set length(value: number) {
    if (value < 0) {
      Result.fail<Floor>("Length must be greater than 0");
    }
    else{
      this.props.length = value;
    }
  }

  get width(): number {
    return this.props.width;
  }

  set width(value: number) {
    if (value < 0) {
      Result.fail<Floor>("Width must be greater than 0");
    } else {
      this.props.width = value;
    }
  }

  get buildingCode(): string {
    return this.props.buildingCode;
  }

  set buildingCode(value: string) {
    if (value.length > 5) {
      Result.fail<Floor>("Building code must be 5 characters or less");
    }
    else {
      this.props.buildingCode = value;
    }
  }

  get description(): string {
    return this.props.description;
  }

  set description(value: string) {
    if (value.length > 250) {
      Result.fail<Floor>("Description must be 250 characters or less");
    }
    else{
      this.props.description = value;
    }
  }

  private constructor(props: FloorProps, id?: UniqueEntityID) {
    super(props, id);
  }

  public static create(floorDTO: IFloorDTO, id?: UniqueEntityID): Result<Floor> {

    const guardedProps = [
      { argument: floorDTO.floorNumber, argumentName: "floorNumber" },
      { argument: floorDTO.length, argumentName: "length" },
      { argument: floorDTO.width, argumentName: "width" },
      { argument: floorDTO.buildingCode, argumentName: "buildingCode" },
      { argument: floorDTO.description, argumentName: "description" },
    ];

    const guardResult = Guard.againstNullOrUndefinedBulk(guardedProps);

    if (!guardResult.succeeded) {
      return Result.fail<Floor>(guardResult.message);
    }

    if (floorDTO.buildingCode.length > 5) {
      return Result.fail<Floor>("Building code must be 5 characters or less.");
    }

    if (floorDTO.length <= 0) {
      return Result.fail<Floor>("Length must be greater than 0");
    }

    if (floorDTO.width <= 0) {
      return Result.fail<Floor>("Width must be greater than 0");
    }

    if (floorDTO.description.length > 250) {
      return Result.fail<Floor>("Description must be 250 characters or less");
    }

    const floor = new Floor({
      floorNumber: floorDTO.floorNumber,
      length: floorDTO.length,
      width: floorDTO.width,
      buildingCode: floorDTO.buildingCode,
      description: floorDTO.description
    }, id);

    return Result.ok<Floor>(floor);
  }

  public static edit(floor: Floor, floorDTO: IFloorDTO): Result<Floor> {
    floor.floorNumber = floorDTO.floorNumber ?? floor.floorNumber;
    floor.length = floorDTO.length ?? floor.length;
    floor.width = floorDTO.width ?? floor.width;
    floor.description = floorDTO.description ?? floor.description;
    return Result.ok<Floor>(floor);
  }
}
