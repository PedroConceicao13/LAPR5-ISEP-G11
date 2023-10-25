import { Result } from "../../core/logic/Result";
import IBuildingDTO from "../../dto/IBuildingDTO";

// For commit identification purposes only
export default interface IBuildingService {
    createBuilding(buildingDTO: IBuildingDTO): Promise<Result<IBuildingDTO>>; 
    getBuildings(): Promise<Result<Array<IBuildingDTO>>>;
    editBuilding(buildingCode: string, buildingDTO: IBuildingDTO): Promise<Result<IBuildingDTO>>;
    listBuildingsWithMinAndMaxFloors(minFloors: number, maxFloors: number): Promise<Result<Array<IBuildingDTO>>>;
}