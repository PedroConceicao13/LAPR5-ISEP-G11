import { RoomCategory } from "../domain/roomCategory";

export interface IRoomPersistence {
    domainId: string;
    roomNumber: string;
    roomCategory: RoomCategory;
    length: number;
    width: number;
    description: string;
}