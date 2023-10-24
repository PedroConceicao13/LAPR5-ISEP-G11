import { UniqueEntityID } from "../core/domain/UniqueEntityID";
import { RoomCategory } from "../domain/roomCategory";

export default interface IRoomDTO {
    roomNumber: string;
    floorId: UniqueEntityID;
    roomCategory: RoomCategory;
    length: number;
    width: number;
    description?: string;
}