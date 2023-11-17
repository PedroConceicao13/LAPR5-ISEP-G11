import {Result} from "../../core/logic/Result";
import ILiftDTO from "../../dto/ILiftDTO";

export default interface ILiftService {
    createLift(liftDTO: ILiftDTO): Promise<Result<ILiftDTO>>;
    editLift( liftDTO : ILiftDTO, domainID : string): Promise<Result<ILiftDTO>>;
    listLiftsOfABuilding(buildingCode: string): Promise<Result<Array<ILiftDTO>>>;
    listLifts(): Promise<Result<Array<ILiftDTO>>>;
    listLiftFloors(domainID: string): Promise<Result<string[]>>;
}
