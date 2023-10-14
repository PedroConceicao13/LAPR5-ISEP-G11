import {Repo} from "../../core/infra/Repo";
import {Floor} from "../../domain/Floor";
import {FloorId} from "../../domain/floorId";

export default interface IFloorRepo extends Repo<Floor> {
    save(floor: Floor): Promise<Floor>;
    findByDomainId(floorId: FloorId | string): Promise<Floor>;
}
