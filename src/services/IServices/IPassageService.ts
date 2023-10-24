import PassageDTO from "../../dto/IPassageDTO";
import {Result} from "../../core/logic/Result";

export default interface IPassageService {
  createPassage(passageDTO: PassageDTO): Promise<Result<PassageDTO>>;
  editPassage(passageId: string, passageDTO: PassageDTO): Promise<Result<PassageDTO>>;
  listAllPassages(): Promise<Result<PassageDTO[]>>;
}
