import { UniqueEntityID } from "../../core/domain/UniqueEntityID";
import {Repo} from "../../core/infra/Repo";
import {Floor} from "../../domain/floor";
import {FloorId} from "../../domain/floorId";

export default interface IFloorRepo extends Repo<Floor> {
    save(floor: Floor): Promise<Floor>;
    findByDomainId(floorId: string): Promise<Floor>;
    findAll(): Promise<Array<Floor>>;
    findByBuildingCodeAndFloorNumber(buildingCode: string, floorNumber: number): Promise<Floor>;
    findByBuildingCode(buildingCode: string): Promise<Array<Floor>>;
}
