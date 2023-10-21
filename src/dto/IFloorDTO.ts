import buildingSchema from "../persistence/schemas/buildingSchema";

export default interface FloorDTO {
    domainID : string;
    floorNumber : number;
    length : number;
    width : number;
    buildingCode : string;
    description : string;
    floorCode : string;
}