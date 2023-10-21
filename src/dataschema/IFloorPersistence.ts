import buildingSchema from "../persistence/schemas/buildingSchema";

export interface IFloorPersistence {
    domainId: string;
    floorNumber: number;
    length: number;
    width: number;
    buildingCode: string;
    description: string;
    floorCode: string;
}