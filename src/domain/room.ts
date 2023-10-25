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
        this.props.roomNumber = value;
    }

    set floorId(value: UniqueEntityID){
        this.props.floorId = value;
    }

    set roomCategory(value: RoomCategory){
        this.props.roomCategory = value;
    }

    set length(value: number){
        this.props.length = value;
    }

    set width(value: number){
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

        /*const roomNumber = roomDTO.roomNumber;
        const floorId = roomDTO.floorId;
        const roomCategory = roomDTO.roomCategory;
        const length = roomDTO.length;
        const width = roomDTO.width;
        const description = roomDTO.description;

        if(!roomNumber || roomNumber.length > 50){
            return Result.fail<Room>("Room number cannot be empty");
        } else {
            const room = new Room({ roomNumber, roomCategory, length, width, description, floorId }, id);
            return Result.ok<Room>(room);
        } */


    }


}