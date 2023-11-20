import PassageDTO from "./IPassageDTO";

export interface FloorWithPassagesDTO {
    floorNumber: number;
    buildingCode: string;
    description: string;
    passages: PassageDTO[];
}

