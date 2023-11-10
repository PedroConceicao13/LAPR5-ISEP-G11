import { AggregateRoot } from "../../core/domain/AggregateRoot";
import { UniqueEntityID } from "../../core/domain/UniqueEntityID";
import { Result } from "../../core/logic/Result";
import { RoomCategory } from "./roomCategory";
import IRoomDTO from "../../dto/IRoomDTO";
import { Size } from "../value_objects/size";
import { Description } from "../value_objects/description";
import { RoomNumber } from "./roomNumber";
import { Guard } from "../../core/logic/Guard";

interface RoomProps {
  roomNumber: RoomNumber;
  floorId: UniqueEntityID,
  roomCategory: RoomCategory;
  length: Size;
  width: Size;
  description?: Description;
}

export class Room extends AggregateRoot<RoomProps> {

  get id(): UniqueEntityID {
    return this._id;
  }

  get roomNumber(): string {
    return this.props.roomNumber.value;
  }

  get floorId(): UniqueEntityID {
    return this.props.floorId;
  }

  get roomCategory(): RoomCategory {
    return this.props.roomCategory;
  }

  get length(): number {
    return this.props.length.value;
  }

  get width(): number {
    return this.props.width.value;
  }

  get description(): string {
    return this.props.description.value;
  }

  private constructor(props: RoomProps, id?: UniqueEntityID) {
    super(props, id);
  }

  public static create(roomDTO: IRoomDTO, id?: UniqueEntityID): Result<Room> {
    const guardedProps = [
      { argument: roomDTO.roomNumber, argumentName: "roomNumber" },
      { argument: roomDTO.floorId, argumentName: "floorId" },
      { argument: roomDTO.roomCategory, argumentName: "roomCategory" },
      { argument: roomDTO.length, argumentName: "length" },
      { argument: roomDTO.width, argumentName: "width" }
    ];

    const guardResult = Guard.againstNullOrUndefinedBulk(guardedProps);
    if (!guardResult.succeeded) return Result.fail<Room>(guardResult.message);

    try {
      const room = new Room({
        roomNumber: RoomNumber.valueOf(roomDTO.roomNumber),
        floorId: roomDTO.floorId,
        roomCategory: roomDTO.roomCategory,
        length: Size.valueOf(roomDTO.length),
        width: Size.valueOf(roomDTO.width),
        description: Description.valueOf(roomDTO.description)
      }, id);
      return Result.ok<Room>(room);
    } catch (e) {
      return Result.fail<Room>(e.message);
    }
  }
}
