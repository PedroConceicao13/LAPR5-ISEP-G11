import {AggregateRoot} from "../core/domain/AggregateRoot";
import {UniqueEntityID} from "../core/domain/UniqueEntityID";

import {Result} from "../core/logic/Result";

import ILiftDTO from "../dto/ILiftDTO";
import {Guard} from "../core/logic/Guard";

interface LiftProps {
  buildingCode: string;
  liftCode: string;
  floorIds: string[];
  brand: string;
  model: string;
  serialNumber: string;
  description: string;
}

export class Lift extends AggregateRoot<LiftProps> {
  get id(): UniqueEntityID {
    return this._id;
  }

  get buildingCode(): string {
    return this.props.buildingCode;
  }

  set buildingCode(value: string) {
    if (Lift.validateBuildingCode(value)) {
      this.props.buildingCode = value;
    }
  }

  get liftCode(): string {
    return this.props.liftCode;
  }

  get floorIds(): string[] {
    return this.props.floorIds;
  }

  set floorIds(value: string[]) {
    if (Lift.validateFloorIds(value)) {
      this.props.floorIds = value;
    }
  }

  get brand(): string {
    return this.props.brand;
  }

  set brand(value: string) {
    if (Lift.validateBrand(value)) {
      this.props.brand = value;
    }
  }

  get model(): string {
    return this.props.model;
  }

  set model(value: string) {
    if (Lift.validateModel(value)) {
      this.props.model = value;
    }
  }

  get serialNumber(): string {
    return this.props.serialNumber;
  }

  set serialNumber(value: string) {
    if (Lift.validateSerialNumber(value)) {
      this.props.serialNumber = value;
    }
  }

  get description(): string {
    return this.props.description;
  }

  set description(value: string) {
    if (Lift.validateDescription(value)) {
      this.props.description = value;
    }
  }

  private constructor(props: LiftProps, id?: UniqueEntityID) {
    super(props, id);
  }

  public static create(liftDTO: ILiftDTO, id?: UniqueEntityID): Result<Lift> {

    const guardedProps = [
      {argument: liftDTO.buildingCode, argumentName: 'buildingCode'},
      {argument: liftDTO.floorIds, argumentName: 'floorId'},
    ];

    const guardResult = Guard.againstNullOrUndefinedBulk(guardedProps);

    if (!guardResult.succeeded) {
      return Result.fail<Lift>(guardResult.message);
    }

    if (!Lift.validateBuildingCode(liftDTO.buildingCode)) {
      return Result.fail<Lift>("Building code is invalid.");
    }

    if (!Lift.validateFloorIds(liftDTO.floorIds)) {
      return Result.fail<Lift>("Floor ids are invalid.");
    }

    if (liftDTO.brand && !Lift.validateBrand(liftDTO.brand)) {
      return Result.fail<Lift>("Brand is invalid.");
    }

    if (liftDTO.model && !Lift.validateModel(liftDTO.model)) {
      return Result.fail<Lift>("Model is invalid.");
    }

    if (liftDTO.serialNumber && !Lift.validateSerialNumber(liftDTO.serialNumber)) {
      return Result.fail<Lift>("Serial number is invalid.");
    }

    if (liftDTO.description && !Lift.validateDescription(liftDTO.description)) {
      return Result.fail<Lift>("Description is invalid.");
    }

    const lift = new Lift({
      buildingCode: liftDTO.buildingCode,
      floorIds: liftDTO.floorIds,
      brand: liftDTO.brand,
      model: liftDTO.model,
      serialNumber: liftDTO.serialNumber,
      description: liftDTO.description,
      liftCode: liftDTO.buildingCode + "1"
    }, id);
    return Result.ok<Lift>(lift)
  }

  public edit(liftDTO: ILiftDTO): Result<Lift> {
    this.floorIds = liftDTO.floorIds ?? this.floorIds;
    this.brand = liftDTO.brand ?? this.brand;
    this.model = liftDTO.model ?? this.model;
    this.serialNumber = liftDTO.serialNumber ?? this.serialNumber;
    this.description = liftDTO.description ?? this.description;
    return Result.ok<Lift>(this);
  }

  private static validateBuildingCode(value: string): boolean {
    return value && value.length <= 5 && value.trim().length > 0;
  }

  private static validateFloorIds(value: string[]): boolean {
    if (!value || value.length == 0) return false;

    for (let floorId of value) {
      if (!floorId || floorId.length > 50 || floorId.trim().length == 0) {
        return false;
      }
    }
    return true;
  }

  private static validateBrand(value: string): boolean {
    return value && value.length <= 50 && value.trim().length > 0;
  }

  private static validateModel(value: string): boolean {
    return value && value.length <= 50 && value.trim().length > 0;
  }

  private static validateSerialNumber(value: string): boolean {
    return value && value.length <= 50 && value.trim().length > 0 && /^\S+$/.test(value);
  }

  private static validateDescription(value: string): boolean {
    return value && value.length <= 250 && value.trim().length > 0;
  }
}

