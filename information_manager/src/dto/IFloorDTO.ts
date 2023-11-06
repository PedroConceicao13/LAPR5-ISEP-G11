import buildingSchema from "../persistence/schemas/buildingSchema";

export default interface IFloorDTO {
    floorNumber : number;
    length : number;
    width : number;
    buildingCode : string;
    description : string;
}
