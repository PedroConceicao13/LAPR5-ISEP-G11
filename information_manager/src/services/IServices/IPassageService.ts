import PassageDTO from "../../dto/IPassageDTO";
import {Result} from "../../core/logic/Result";
import IFloorDTO from "../../dto/IFloorDTO";

export default interface IPassageService {
  createPassage(passageDTO: PassageDTO): Promise<Result<PassageDTO>>;
  editPassage(passageId: string, passageDTO: PassageDTO): Promise<Result<PassageDTO>>;
  listAllPassages(): Promise<Result<PassageDTO[]>>;
  listPassagesBetweenBuildings(buildingCodeA: string, buildingCodeB: string): Promise<Result<PassageDTO[]>>;
  listFloorsWithPassages(buildingCode: string): Promise<Result<Array<IFloorDTO>>>;
}
