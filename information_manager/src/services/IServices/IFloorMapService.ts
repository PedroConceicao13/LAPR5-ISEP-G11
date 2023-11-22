import {Result} from "../../core/logic/Result";
import { FloorMapDTO } from "../../dto/IFloorMapDTO";

export default interface IFloorMapService {
  getFloorMap(floorId: string): Promise<Result<String>>;
  createFloorMap(floorId: string, file: any): Promise<Result<FloorMapDTO>>;
  getAllFloorMaps(): Promise<Result<String>>;
}
