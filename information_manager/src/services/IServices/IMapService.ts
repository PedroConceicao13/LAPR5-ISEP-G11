import {Result} from "../../core/logic/Result";
import MapDTO from "../../dto/IMapDTO";
import { UniqueEntityID } from "../../core/domain/UniqueEntityID";

export default interface IMapService {
  //importMap(floorMapDTO: MapDTO): Promise<Result<MapDTO>>;
  getFloorMap(floorId: string): Promise<Result<String>>;
  createFloorMap(floorId: string, file: any): Promise<Result<MapDTO>>;
  getAllFloorMaps(): Promise<Result<String>>;
  getPaths(roomNumberA: string, roomNumberB: string): Result<String>;
}
