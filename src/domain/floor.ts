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

    private constructor (props: FloorProps, id?: UniqueEntityID) {
        super(props, id);
    }
    public static create (floorDTO: IFloorDTO, id?: UniqueEntityID): Result<Floor> {
        const floorNumber = floorDTO.floorNumber;
        const length = floorDTO.length;
        const width = floorDTO.width;
        const buildingCode = floorDTO.buildingCode;
        const description = floorDTO.description;

         if (!!length === false || length <= 0) {
            return Result.fail<Floor>('Must provide a floor length')
        }
        else if (!!width === false || width <= 0) {
            return Result.fail<Floor>('Must provide a floor width')
        } else {
            const floor = new Floor({floorNumber, length, width, buildingCode, description}, id);
            return Result.ok<Floor>( floor )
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
