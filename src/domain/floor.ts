import { AggregateRoot } from "../core/domain/AggregateRoot";
import { UniqueEntityID } from "../core/domain/UniqueEntityID";

import { Result } from "../core/logic/Result";
import { FloorId } from "./floorId";

import IFloorDTO from "../dto/IFloorDTO";




interface FloorProps {
    floorNumber : number;
    length : number;
    width : number;
    buildingCode : string;
    description?: string;
    floorCode: string;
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
        this.props.buildingCode = value;
    }

    get description(): string {
        return this.props.description;
    }

    set description(value: string) {
        this.props.description = value;
    }

    get floorCode(): string {
        return this.props.floorCode;
    }

    set floorCode(value: string) {
        this.props.floorCode = value;
    }

    private constructor (props: FloorProps, id?: UniqueEntityID) {
        super(props, id);
    }
    public static create (floorDTO: IFloorDTO, id?: UniqueEntityID): Result<Floor> {
        const floorNumber = floorDTO.floorNumber;
        const length = floorDTO.length;
        const width = floorDTO.width;
        const buildingCode = floorDTO.buildingCode;
        const description = floorDTO.description;
        const floorCode = floorDTO.floorCode;

        if (!!floorNumber === false || floorNumber <= 0) {
            return Result.fail<Floor>('Must provide a floor number')
        } else if (!!length === false || length <= 0) {
            return Result.fail<Floor>('Must provide a floor length')
        }
        else if (!!width === false || width <= 0) {
            return Result.fail<Floor>('Must provide a floor width')
        } else {
            const floor = new Floor({floorNumber, length, width, buildingCode, description, floorCode}, id);
            return Result.ok<Floor>( floor )
        }
    }
}