import { AggregateRoot } from "../../core/domain/AggregateRoot";
import { UniqueEntityID } from "../../core/domain/UniqueEntityID";

import { Result } from "../../core/logic/Result";

import ILiftDTO from "../../dto/ILiftDTO";
import { BuildingCode } from "../building/buildingCode";
import { LiftBrand } from "./liftBrand";
import { LiftModel } from "./liftModel";
import { LiftSerialNumber } from "./liftSerialNumber";
import { Description } from "../value_objects/description";
import { LiftCode } from "./liftCode";

interface LiftProps {
  buildingCode: BuildingCode;
  liftCode: LiftCode;
  floorIds: string[];
  brand?: LiftBrand;
  model?: LiftModel;
  serialNumber?: LiftSerialNumber;
  description?: Description;
}

export class Lift extends AggregateRoot<LiftProps> {
  get id(): UniqueEntityID {
    return this._id;
  }

  get buildingCode(): string {
    return this.props.buildingCode.value ;
  }

  get liftCode(): string {
    return this.props.liftCode.value;
  }

  get floorIds(): string[] {
    return this.props.floorIds;
  }

  private set floorIds(value: string[]) {
    if (Lift.validateFloorIds(value)) {
      this.props.floorIds = value;
    }
  }

  get brand(): string {
    return this.props.brand?.value;
  }

  private set brand(value: string) {
    this.props.brand = LiftBrand.valueOf(value);
  }

  get model(): string {
    return this.props.model?.value;
  }

  private set model(value: string) {
    this.props.model = LiftModel.valueOf(value);
  }

  get serialNumber(): string {
    return this.props.serialNumber?.value;
  }

  private set serialNumber(value: string) {
    this.props.serialNumber = LiftSerialNumber.valueOf(value);
  }

  get description(): string {
    return this.props.description?.value;
  }

  private set description(value: string) {
    this.props.description = Description.valueOf(value);
  }

  private constructor(props: LiftProps, id?: UniqueEntityID) {
    super(props, id);
  }

  public static create(liftDTO: ILiftDTO, id?: UniqueEntityID): Result<Lift> {
    if (liftDTO == null) return Result.fail<Lift>("LiftDTO cannot be null or undefined.");

    if (!Lift.validateFloorIds(liftDTO.floorIds)) {
      return Result.fail<Lift>("Floor ids are invalid.");
    }

    const lift = new Lift({
      buildingCode: BuildingCode.valueOf(liftDTO.buildingCode),
      floorIds: liftDTO.floorIds,
      liftCode: LiftCode.valueOf(liftDTO.buildingCode + "1"),
      brand: LiftBrand.valueOf(liftDTO.brand),
      model: LiftModel.valueOf(liftDTO.model),
      serialNumber: LiftSerialNumber.valueOf(liftDTO.serialNumber),
      description: Description.valueOf(liftDTO.description)
    }, id);
    return Result.ok<Lift>(lift)
  }

  public edit(liftDTO: ILiftDTO): Result<Lift> {
    try {
      if (liftDTO.floorIds != undefined) this.floorIds = liftDTO.floorIds;
      if (liftDTO.brand != undefined) this.brand = liftDTO.brand;
      if (liftDTO.model != undefined) this.model = liftDTO.model;
      if (liftDTO.serialNumber != undefined) this.serialNumber = liftDTO.serialNumber;
      if (liftDTO.description != undefined) this.description = liftDTO.description;
      return Result.ok<Lift>(this);
    } catch (error) {
      return Result.fail<Lift>(error.message);
    }
  }

  private static validateFloorIds(value: string[]): boolean {
    if (!value || value.length == 0) return false;

    for (let floorId of value) {
      if (!floorId  || floorId.length > 50 || floorId.trim().length == 0) {
        return false;
      }
    }
    return true;
  }
}

