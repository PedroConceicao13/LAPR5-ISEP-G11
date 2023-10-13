import { Result } from "../../core/logic/Result";
import IBuildingDTO from "../../dto/IBuildingDTO";

export default interface IBuildingService {
    createBuilding(buildingDTO: IBuildingDTO): Promise<Result<IBuildingDTO>>; // Q: What is this Promise<Result<IBuildingDTO>>? A: It's a promise that returns a Result of type IBuildingDTO
}