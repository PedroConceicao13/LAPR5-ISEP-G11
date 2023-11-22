import { Service , Inject } from 'typedi';
import IMapRepo from '../services/IRepos/IMapRepo';
import { MapMap } from '../mappers/MapMap';


import { Document, FilterQuery, Model } from 'mongoose';
import  {IMapPersistence}  from '../dataschema/IMapPersistence';
import { Result } from '../core/logic/Result';
import { FloorMap } from "../domain/map";



@Service()
export default class MapRepo implements IMapRepo {

  private models: any;

  constructor(
    @Inject('mapSchema') private floorMapSchema : Model<IMapPersistence & Document>,

  ) {}


  private createBaseQuery (): any {
    return {
      where: {},
    }
  }

  public async exists(floorMap: FloorMap): Promise<boolean> {

    const idX = floorMap.id instanceof FloorMap ? (<FloorMap>floorMap.id): floorMap.id;

    const query = { domainId: idX};

    const floorMapDocument = await this.floorMapSchema.findOne( query as FilterQuery<IMapPersistence & Document>);

    return !!floorMapDocument === true;
  }


  public async save(floorMap: any): Promise<any> {

    const query = { domainId: floorMap.id.toString() };
    const floorMapDocument = await this.floorMapSchema.findOne( query );

    try {
      if (floorMapDocument === null) {

        const rawFloorMap: any = await MapMap.toPersistence(floorMap);
        const floorMapCreated = await this.floorMapSchema.create(rawFloorMap);

        return MapMap.toDomain(rawFloorMap);
      } else {
        return MapMap.toDomain(floorMapDocument);
      }
    } catch (err) {
      throw err;
    }

  }
  async findByFloorId(floorId: string): Promise<Result<FloorMap>> {

    const query = {floorId: floorId};

    const floorMapDocument = await this.floorMapSchema.findOne(query as FilterQuery<IMapPersistence & Document>);

    if (floorMapDocument) {
      return Result.ok<FloorMap>(MapMap.toDomain(floorMapDocument));
    } else {
      return Result.fail<FloorMap>("FloorMap not found");
    }
  }

  async findAll(): Promise<Result<FloorMap[]>> {
    try {
      const floorMapOrError = await this.floorMapSchema.find();
      if (floorMapOrError === null) {
        return Result.fail<FloorMap[]>("FloorMap not found");
      } else {
        return Result.ok<FloorMap[]>(floorMapOrError.map((floorMap) => MapMap.toDomain(floorMap)));
      }
    } catch (err) {
      return Result.fail<FloorMap[]>(err.message);
    }
  }
}
