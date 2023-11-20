import PassageDTO from "../../dto/IPassageDTO";
import {Result} from "../../core/logic/Result";
import IFloorDTO from "../../dto/IFloorDTO";
import InputPassageDTO from "../../dto/IInputPassageDTO";
import {FloorWithPassagesDTO} from "../../dto/IFloorWithPassagesDTO";

export default interface IPassageService {
  createPassage(passageDTO: InputPassageDTO): Promise<Result<PassageDTO>>;
  editPassage(passageId: string, passageDTO: InputPassageDTO): Promise<Result<PassageDTO>>;
  listAllPassages(): Promise<Result<PassageDTO[]>>;
  listPassagesBetweenBuildings(buildingCodeA: string, buildingCodeB: string): Promise<Result<PassageDTO[]>>;
  listFloorsWithPassages(buildingCode: string): Promise<Result<Array<FloorWithPassagesDTO>>>;
}
