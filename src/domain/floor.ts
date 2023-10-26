import { AggregateRoot } from "../core/domain/AggregateRoot";
import { UniqueEntityID } from "../core/domain/UniqueEntityID";

import { Result } from "../core/logic/Result";
import { FloorId } from "./floorId";

import IFloorDTO from "../dto/IFloorDTO";

import { Guard } from "../core/logic/Guard";


interface FloorProps {
    floorNumber : number;
    length : number;
    width : number;
    buildingCode : string;
    description?: string;
}

export class Floor extends AggregateRoot<FloorProps> {
    get id (): UniqueEntityID {
        return this._id;
    }
    get floorId (): FloorId {
        return new FloorId(this.floorId.toValue());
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
        this.props.length = value;
    }
    get width(): number {
        return this.props.width;
    }
    set width(value: number) {
        this.props.width = value;
    }

    get buildingCode(): string {
        return this.props.buildingCode;
    }

    set buildingCode(value: string) {
        if (value.length > 5){
            throw new Error("building code must be 5 characteres or less.");
        }
        this.props.buildingCode = value;
    }

    get description(): string {
        return this.props.description;
    }

    set description(value: string) {
        if (value.length > 250){
            throw new Error("description must be 250 characteres or less");
        }
        this.props.description = value;
    }

    private constructor (props: FloorProps, id?: UniqueEntityID) {
        super(props, id);
    }
    public static create (floorDTO: IFloorDTO, id?: UniqueEntityID): Result<Floor> {

        const guardedProps = [
            { argument: floorDTO.floorNumber, argumentName: 'floorNumber' },
            { argument: floorDTO.length, argumentName: 'length' },
            { argument: floorDTO.width, argumentName: 'width' },
            { argument: floorDTO.buildingCode, argumentName: 'buildingCode' },
            { argument: floorDTO.description, argumentName: 'description'}
        ];

        const guardResult = Guard.againstNullOrUndefinedBulk(guardedProps);

        if (floorDTO.buildingCode.length > 5 ){
            return Result.fail<Floor>("building code must be 5 characteres or less.");
        }

        if (floorDTO.description.length > 250){
            return Result.fail<Floor>("description must be 250 characteres or less");
        }

        if (!guardResult.succeeded) {
            return Result.fail<Floor>(guardResult.message);
        } else {
            const floor = new Floor({
                floorNumber: floorDTO.floorNumber,
                length: floorDTO.length,
                width: floorDTO.width,
                buildingCode: floorDTO.buildingCode,
                description: floorDTO.description
            }, id);

            return Result.ok<Floor>(floor);
        }
    }

    public static edit(floor: Floor, floorDTO: IFloorDTO): Result<Floor> {
        floor.floorNumber = floorDTO.floorNumber ?? floor.floorNumber;
        floor.length = floorDTO.length ?? floor.length;
        floor.width = floorDTO.width ?? floor.width;
        floor.description = floorDTO.description ?? floor.description;
        return Result.ok<Floor>(floor);
    }
}
