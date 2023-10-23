import { RoomCategory } from "../domain/roomCategory";

export default interface IRoomDTO {
    roomNumber: string;
    roomCategory: RoomCategory;
    length: number;
    width: number;
    description?: string;
}