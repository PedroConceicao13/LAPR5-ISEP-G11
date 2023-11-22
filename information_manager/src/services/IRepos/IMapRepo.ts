import {Repo} from "../../core/infra/Repo";
import {FloorMap} from "../../domain/map";
import { Result } from "../../core/logic/Result";

export default interface IMapRepo extends Repo<FloorMap> {
  save(map: FloorMap): Promise<any>;
  findByFloorId(floorId: string): Promise<Result<FloorMap>>
  findAll(): Promise<Result<FloorMap[]>>;
}
