import { AggregateRoot } from "../core/domain/AggregateRoot";
import { UniqueEntityID } from "../core/domain/UniqueEntityID";

import { Result } from "../core/logic/Result";
import { LiftId } from "./liftId";

import ILiftDTO from "../dto/ILiftDTO";
import { Guard } from "../core/logic/Guard";

interface LiftProps {
    buildingCode : string;
    liftCode : string;
    floorIds: string[];
    brand: string;
    model: string;
    serialNumber: string;
    description: string;
}

export class Lift extends AggregateRoot<LiftProps> {
    get id (): UniqueEntityID {
        return this._id;
    }
    get liftId (): LiftId {
        return new LiftId(this.id.toValue());
    }

    get buildingCode(): string {
        return this.props.buildingCode;
    }

    set buildingCode(value: string) {
        this.props.buildingCode = value;
    }

    get liftCode(): string {
        return this.props.liftCode;
    }

    set liftCode(value: string) {
        this.props.liftCode = value;
    }

    get floorIds(): string[] {
        return this.props.floorIds;
    }

    set floorIds(value: string[]) {
        this.props.floorIds = value;
    }

    get brand(): string {
        return this.props.brand;
    }

    set brand(value: string) {
        this.props.brand = value;
    }

    get model(): string {
        return this.props.model;
    }

    set model(value: string) {
        this.props.model = value;
    }

    get serialNumber(): string {
        return this.props.serialNumber;
    }

    set serialNumber(value: string) {
        this.props.serialNumber = value;
    }

    get description(): string {
        return this.props.description;
    }

    set description(value: string) {
        this.props.description = value;
    }

    private constructor (props: LiftProps, id?: UniqueEntityID) {
        super(props, id);
    }

    public static create (liftDTO : ILiftDTO, id?: UniqueEntityID): Result<Lift> {

        const guardedProps = [
            { argument: liftDTO.buildingCode, argumentName: 'buildingCode' },
            { argument: liftDTO.floorIds, argumentName: 'floorId' },
        ];

        const guardResult = Guard.againstNullOrUndefinedBulk(guardedProps);

        if (!guardResult.succeeded) {
            return Result.fail<Lift>(guardResult.message);
        } else {
            const lift = new Lift({
                buildingCode: liftDTO.buildingCode,
                floorIds: liftDTO.floorIds,
                brand: liftDTO.brand,
                model :liftDTO.model,
                serialNumber: liftDTO.serialNumber,
                description: liftDTO.description,
                liftCode: liftDTO.buildingCode + "1"
            }, id);
             return Result.ok<Lift>( lift )
        }
    }

    public static edit(lift: Lift, liftDTO: ILiftDTO): Result<Lift> {
        lift.floorIds = liftDTO.floorIds ?? lift.floorIds;
        lift.brand = liftDTO.brand ?? lift.brand;
        lift.model = liftDTO.model ?? lift.model;
        lift.serialNumber = liftDTO.serialNumber ?? lift.serialNumber;
        lift.description = liftDTO.description ?? lift.description;
        return Result.ok<Lift>(lift);
    }
}

