import { AggregateRoot } from "../core/domain/AggregateRoot";
import { UniqueEntityID } from "../core/domain/UniqueEntityID";
import { Result } from "../core/logic/Result";
import { RoomId } from "./roomId";
import { RoomCategory } from "./roomCategory";
import { Guard } from "../core/logic/Guard";
import  IRoomDTO  from "../dto/IRoomDTO";

interface RoomProps {
    roomNumber: string;
    floorId: UniqueEntityID,
    roomCategory: RoomCategory;
    length: number;
    width: number;
    description?: string;
}

export class Room extends AggregateRoot<RoomProps> {

    get id(): UniqueEntityID {
        return this._id;
    }

    get roomId(): RoomId {
        return new RoomId(this.id.toValue());
    }

    get roomNumber(): string {
        return this.props.roomNumber
    }

    get floorId(): UniqueEntityID {
        return this.props.floorId;
    }

    get roomCategory(): RoomCategory {
        return this.props.roomCategory;
    }

    get length(): number {
        return this.props.length;
    }

    get width(): number {
        return this.props.width;
    }

    get description(): string | undefined {
        return this.props.description;
    }

    set roomNumber(value: string){
        if(!value || value.length > 50 || !/^[\w\s]+$/.test(value)){
          Result.fail<Room>("Invalid room number");
        }
        this.props.roomNumber = value;
    }

    set floorId(value: UniqueEntityID){
        this.props.floorId = value;
    }

    set roomCategory(value: RoomCategory){
        if(!Object.values(RoomCategory).includes(value)){
          Result.fail<Room>('Invalid room category');
        }
        this.props.roomCategory = value;
    }

    set length(value: number){
        if(value <= 0){
            Result.fail<Room>('Room length must be greater than 0');
        }
        this.props.length = value;
    }

    set width(value: number){
        if(value <= 0){
            Result.fail<Room>('Room width must be greater than 0');
        }
        this.props.width = value;
    }

    set description(value: string | undefined){
        this.props.description = value;
    }

    private constructor(props: RoomProps, id?: UniqueEntityID) {
        super(props, id);
    }

    public static create(roomDTO: IRoomDTO, id?: UniqueEntityID): Result<Room> {

        const guardedProps = [
            { argument: roomDTO.roomNumber, argumentName: 'roomNumber' },
            { argument: roomDTO.floorId, argumentName: 'floorId' },
            { argument: roomDTO.roomCategory, argumentName: 'roomCategory' },
            { argument: roomDTO.length, argumentName: 'length' },
            { argument: roomDTO.width, argumentName: 'width' }
        ];

        const guardResult = Guard.againstNullOrUndefinedBulk(guardedProps);

        if(roomDTO.roomNumber.length > 50){
            return Result.fail<Room>('Room number must have less than 50 characters');
        }

        const roomCategories = Object.keys(RoomCategory).map(key => RoomCategory[key as any]);

        if(!roomCategories.includes(roomDTO.roomCategory)) {
          return Result.fail<Room>('Invalid room category');
        }

        /*if(!Object.values(RoomCategory).includes(roomDTO.roomCategory)){
            return Result.fail<Room>('Invalid room category');
        } */

        if(roomDTO.length <= 0 || roomDTO.width <= 0){
            return Result.fail<Room>('Room length and width must be greater than 0');
        }

        if(roomDTO.description && roomDTO.description.length > 250){
            return Result.fail<Room>('Room description must have less than 250 characters');
        }

        if (!guardResult.succeeded) {
            return Result.fail<Room>(guardResult.message);
        } else {

                const room = new Room({
                    roomNumber: roomDTO.roomNumber,
                    floorId: roomDTO.floorId,
                    roomCategory: roomDTO.roomCategory,
                    length: roomDTO.length,
                    width: roomDTO.width,
                    description: roomDTO.description
                }, id);

                return Result.ok<Room>(room);
        }
    }


}
