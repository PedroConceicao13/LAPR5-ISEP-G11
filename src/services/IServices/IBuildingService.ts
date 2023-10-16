import { Result } from "../../core/logic/Result";
import IBuildingDTO from "../../dto/IBuildingDTO";

export default interface IBuildingService {
<<<<<<< HEAD
    createBuilding(buildingDTO: IBuildingDTO): Promise<Result<IBuildingDTO>>; 
    getBuildings(): Promise<Result<Array<IBuildingDTO>>>;
=======
    createBuilding(buildingDTO: IBuildingDTO): Promise<Result<IBuildingDTO>>;
>>>>>>> 69ab57a3c1f8c41fb1a211fbc55324e14c9250eb
}