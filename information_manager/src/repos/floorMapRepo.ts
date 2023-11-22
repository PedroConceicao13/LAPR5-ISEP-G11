import { Inject, Service } from "typedi";
import IFloorMapRepo from "../services/IRepos/IFloorMapRepo";
import { FloorMap } from "../domain/floorMap/floorMap";
import { Document, FilterQuery, Model } from "mongoose";
import { IFloorMapPersistence } from "../dataschema/IFloorMapPersistence";
import { Result } from "../core/logic/Result";
import { FloorMapMap } from "../mappers/FloorMapMap";
import { floorMapSchema } from "../persistence/schemas/floorMapSchema";

@Service()
export default class FloorMapRepo implements IFloorMapRepo {
  constructor(
    @Inject('floorMapSchema') private floorMapSchema : Model<IFloorMapPersistence & Document>,
  ) {}

  public async exists(floorMap: FloorMap): Promise<boolean> {
    const idX = floorMap.id instanceof FloorMap ? (<FloorMap>floorMap.id): floorMap.id;
    const query = { domainId: idX};
    const floorMapDocument = await this.floorMapSchema.findOne( query );
    return !!floorMapDocument === true;
  }

  public async save(floorMap: FloorMap): Promise<any> {
    const query = { domainId: floorMap.id.toString() };
    const floorMapDocument = await this.floorMapSchema.findOne( query );
    if (floorMapDocument === null) {
      const rawFloorMap: any = await FloorMapMap.toPersistence(floorMap);
      const floorMapCreated = await this.floorMapSchema.create(rawFloorMap);
      return FloorMapMap.toDomain(floorMapCreated);
    }

    if (floorMap.map) floorMapDocument.map = JSON.stringify(floorMap.map);
    return FloorMapMap.toDomain(floorMapDocument);
  }

  public async findByFloorId(floorId: string): Promise<Result<FloorMap>> {
    const query = {floorId: floorId};

    const floorMapDocument = await this.floorMapSchema.findOne(query as FilterQuery<IFloorMapPersistence & Document>);

    if (floorMapDocument) {
      return Result.ok<FloorMap>(FloorMapMap.toDomain(floorMapDocument));
    } else {
      return Result.fail<FloorMap>("FloorMap not found");
    }
  }
}
