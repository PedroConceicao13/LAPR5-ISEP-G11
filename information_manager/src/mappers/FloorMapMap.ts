import { Mapper } from "../core/infra/Mapper";
import { FloorMap } from "../domain/floorMap/floorMap";
import { FloorMapDTO } from "../dto/IFloorMapDTO";
import { Document, Model } from "mongoose";
import { IFloorMapPersistence } from "../dataschema/IFloorMapPersistence";
import { UniqueEntityID } from "../core/domain/UniqueEntityID";

export class FloorMapMap extends Mapper<FloorMap> {
  public static toDTO(floorMap: FloorMap): FloorMapDTO {
    return {
      floorId: floorMap.floorId,
      map: JSON.stringify(floorMap.map)
    } as FloorMapDTO;
  }

  public static toDomain(raw: any | Model<IFloorMapPersistence & Document>): FloorMap {
    const floorMapOrError = FloorMap.create(
      {
        floorId: raw.floorId,
        map: JSON.parse(raw.map)
      },
      new UniqueEntityID(raw._id)
    );

    if (floorMapOrError.isFailure) {
      throw new Error(floorMapOrError.error.toString());
    }

    return floorMapOrError.getValue();
  }

  public static async toPersistence(floorMap: FloorMap): Promise<any> {
    return {
      domainId: floorMap.id.toString(),
      floorId: floorMap.floorId,
      map: JSON.stringify(floorMap.map)
    };
  }
}
