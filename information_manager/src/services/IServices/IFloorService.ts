import { UniqueEntityID } from "../../core/domain/UniqueEntityID";
import {Result} from "../../core/logic/Result";
import IFloorDTO from "../../dto/IFloorDTO";

export default interface IFloorService {
    createFloor(floorDTO: IFloorDTO): Promise<Result<IFloorDTO>>;
    editFloor( floorDTO : IFloorDTO, domainID : string): Promise<Result<IFloorDTO>>;
    listFloorsOfABuilding(buildingCode: string): Promise<Result<Array<IFloorDTO>>>;
}