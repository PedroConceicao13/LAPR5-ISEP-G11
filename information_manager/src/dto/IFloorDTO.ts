import buildingSchema from "../persistence/schemas/buildingSchema";

export default interface IFloorDTO {
    domain_id : string;
    floorNumber : number;
    length : number;
    width : number;
    buildingCode : string;
    description : string;
}
