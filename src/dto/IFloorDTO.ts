import buildingSchema from "../persistence/schemas/buildingSchema";

export default interface FloorDTO {
    floorNumber : number;
    length : number;
    width : number;
    buildingCode : string;
    description : string;
}
