import { Repo } from "../../core/infra/Repo";
import { FloorMap } from "../../domain/floorMap/floorMap";
import { Result } from "../../core/logic/Result";

export default interface IFloorMapRepo extends Repo<FloorMap> {
  save(map: FloorMap): Promise<any>;
  findByFloorId(floorId: string): Promise<Result<FloorMap>>
}
