import {Mapper} from "../core/infra/Mapper";
import {Document, Model} from "mongoose";
import {IMapPersistence} from "../dataschema/IMapPersistence";
import IFloorMapDTO from "../dto/IMapDTO";

import {UniqueEntityID} from "../core/domain/UniqueEntityID";
import { FloorMap } from "../domain/map";

export class MapMap extends Mapper<FloorMap> {

    public static toDTO(floorMap: FloorMap): IFloorMapDTO {
      /*console.log(JSON.stringify(floorMap.maze));
      console.log(JSON.stringify(floorMap.rooms));
      console.log(JSON.stringify(floorMap.ground));
      console.log(JSON.stringify(floorMap.wall));
      console.log(JSON.stringify(floorMap.player)); */
        return {
            //_id: floorMap.id.toString(),
            floorId: floorMap.floorId,
            maze: JSON.stringify(floorMap.maze),
            ground: JSON.stringify(floorMap.ground),
            wall: JSON.stringify(floorMap.wall),
            player: JSON.stringify(floorMap.player)
        } as IFloorMapDTO;
    }

    public static toDomain(raw: any | Model<IMapPersistence & Document>): FloorMap {

        const floorMapOrError = FloorMap.create(
            {
                floorId: raw.floorId,
                maze: JSON.parse(raw.maze),
                ground: JSON.parse(raw.ground),
                wall: JSON.parse(raw.wall),
                player: JSON.parse(raw.player)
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
            maze: JSON.stringify(floorMap.maze),
            ground: JSON.stringify(floorMap.ground),
            wall: JSON.stringify(floorMap.wall),
            player: JSON.stringify(floorMap.player)
        };
    }
}
