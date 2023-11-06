import IMapService from "./IServices/IMapService";
import {Inject, Service} from "typedi";
import config from "../../config";
import IMapRepo from "./IRepos/IMapRepo";
import MapDTO from "../dto/IMapDTO";
import {Result} from "../core/logic/Result";
import IFloorRepo from "./IRepos/IFloorRepo";
import {Map} from "../domain/map";
import {MapMap} from "../mappers/MapMap";

@Service()
export default class MapService implements IMapService {
  constructor(
    @Inject(config.repos.map.name) private mapRepo: IMapRepo,
    @Inject(config.repos.floor.name) private floorRepo: IFloorRepo
  ) {
  }

  public async importMap(floorMapDTO: MapDTO): Promise<Result<MapDTO>> {
    try {
      await this.globalValidation(floorMapDTO);

      const mapOrError = await Map.import(floorMapDTO);
      if (mapOrError.isFailure) {
        return Result.fail<MapDTO>(mapOrError.errorValue());
      }

      const savedMap = await this.mapRepo.save(mapOrError.getValue());

      const mapDTOResult = await MapMap.toDTO(savedMap) as MapDTO;
      return Result.ok<MapDTO>(mapDTOResult);
    } catch (e) {
      return Result.fail<MapDTO>(e);
    }
  }

  private async globalValidation(mapDTO: MapDTO) {
    // check if floor exists
    const floor = await this.floorRepo.findByDomainId(mapDTO.floorId);
    if (floor === null) throw new Error("Floor not found");

    // check if map is valid
    const size = mapDTO.map.at(0).length;
    if (mapDTO.map.some((row) => row.length !== size)) throw new Error("Map is not valid");
  }
}
