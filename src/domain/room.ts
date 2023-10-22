import { AggregateRoot } from "../core/domain/AggregateRoot";
import { UniqueEntityID } from "../core/domain/UniqueEntityID";
import { RoomId } from "./roomId";

interface RoomProps {
    roomNumber: string;
    category: string;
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

    get category(): string {
        return this.props.category;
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

    set category(value: string){
        this.props.category = value;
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


}