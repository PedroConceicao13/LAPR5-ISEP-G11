import {Map} from "../domain/map";
import {Mapper} from "../core/infra/Mapper";
import MapDTO from "../dto/IMapDTO";
import {UniqueEntityID} from "../core/domain/UniqueEntityID";
import {Document, Model} from "mongoose";
import {IMapPersistence} from "../dataschema/IMapPersistence";

export class MapMap extends Mapper<Map> {
  public static toDTO(map: Map): MapDTO {
    return {
      floorId: map.floorId,
      map: map.map
    } as MapDTO;
  }

  public static toDomain(map: any | Model<IMapPersistence & Document>): Map {
    const floorMapOrError = Map.import(
      map,
      new UniqueEntityID(map.domainId)
    );

    if (floorMapOrError.isFailure) {
      console.log(floorMapOrError.error);
      return null;
    }

    return floorMapOrError.getValue();
  }

  public static toPersistence(map: Map): any {
    return {
      domainId: map.id.toString(),
      floorId: map.floorId,
      map: map.map
    }
  }
}
