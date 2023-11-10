import { RoomCategory } from "../domain/room/roomCategory";

export interface IRoomPersistence {
    domainId: string;
    roomNumber: string;
    floorId: string;
    roomCategory: RoomCategory;
    length: number;
    width: number;
    description: string;
}
