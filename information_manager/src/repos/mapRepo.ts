import IMapRepo from "../services/IRepos/IMapRepo";
import {Inject, Service} from "typedi";
import {Map} from "../domain/map";
import {Document, Model} from "mongoose";
import {IMapPersistence} from "../dataschema/IMapPersistence";
import {MapMap} from "../mappers/MapMap";

@Service()
export default class MapRepo implements IMapRepo {
  constructor(
    @Inject('mapSchema') private mapSchema: Model<IMapPersistence & Document>,
  ) {
  }

  public async save(map: any): Promise<any> {
    const query = {domainId: map.id.toString()};

    const mapDocument = await this.mapSchema.findOne(query);

    if (mapDocument === null) {
      const rawMap: any = MapMap.toPersistence(map);
      const mapCreated = await this.mapSchema.create(rawMap);
      return MapMap.toDomain(mapCreated);
    }

    if (map.floorId) mapDocument.floorId = map.floorId;
    if (map.map) mapDocument.map = map.map;
    mapDocument.save();
    return map;
  }

  exists(t: Map): Promise<boolean> {
    return Promise.resolve(false);
  }
}
