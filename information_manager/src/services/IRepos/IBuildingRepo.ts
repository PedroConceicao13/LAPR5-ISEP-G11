import { Repo } from "../../core/infra/Repo";
import { Building } from "../../domain/building/building";

// For commit identification purposes only
export default interface IBuildingRepo extends Repo<Building> {
    save(building: Building): Promise<Building>;
    findByDomainId(buildingId: string): Promise<Building>;
    findAll(): Promise<Array<Building>>;
    findByCode(buildingCode: string): Promise<Building>;
    exists(building: Building): Promise<boolean>;
}
