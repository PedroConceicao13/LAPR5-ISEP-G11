import { UniqueEntityID } from "../core/domain/UniqueEntityID";

export interface ILiftPersistence {
    domainId: string;
    buildingCode: string;
    liftCode: string;
    floorIds: string[];
    brand: string; 
    model: string;
    serialNumber: string;
    description: string;
}