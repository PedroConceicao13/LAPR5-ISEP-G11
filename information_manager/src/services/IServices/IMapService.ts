import {Result} from "../../core/logic/Result";
import MapDTO from "../../dto/IMapDTO";

export default interface IMapService {
  importMap(floorMapDTO: MapDTO): Promise<Result<MapDTO>>;
}
