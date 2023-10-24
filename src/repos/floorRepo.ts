import { Service , Inject } from 'typedi';
import IFloorRepo from '../services/IRepos/IFloorRepo';
import { Floor } from '../domain/floor';
import { FloorId } from '../domain/floorId';
import { FloorMap } from '../mappers/FloorMap';

import { Document, FilterQuery, Model } from 'mongoose';
import { IFloorPersistence } from '../dataschema/IFloorPersistence';
import { Filter } from 'mongodb';
import { UniqueEntityID } from '../core/domain/UniqueEntityID';

@Service()
export default class FloorRepo implements IFloorRepo{
    private models: any;

    constructor(
        @Inject('floorSchema') private floorSchema : Model<IFloorPersistence & Document>,
    ){}

    private createBaseQuery (): any {
        return{
            where: {},
        }
    }
    public async exists(floor: Floor): Promise<boolean> {
            
            const idX = floor.id instanceof FloorId ? (<FloorId>floor.id).toValue() : floor.id;
        
            const query = { domainId: idX};
            const floorDocument = await this.floorSchema.findOne(query as FilterQuery<IFloorPersistence & Document>);
        
            return !!floorDocument === true;
    }

    public async save(floor: Floor): Promise<Floor> {
        const query = { domainId: floor.id.toString()};

        const floorDocument = await this.floorSchema.findOne(query);

        try{
            if(floorDocument === null){
                const rawFloor: any = FloorMap.toPersistence(floor);

                const floorCreated = await this.floorSchema.create(rawFloor);

                return FloorMap.toDomain(floorCreated);
            } else {
                floorDocument.floorNumber = floor.floorNumber;
                floorDocument.length = floor.length;
                floorDocument.width = floor.width;
                floorDocument.buildingCode = floor.buildingCode;
                floorDocument.description = floor.description;
                await floorDocument.save();

                return floor;
            }
        } catch (err){
            throw err;
        }
    }
    public async findByDomainId(floorId: string): Promise<Floor> {
        const query = { domainId: floorId};
        const floorRecord = await this.floorSchema.findOne(query as FilterQuery<IFloorPersistence & Document>);
        console.log(floorId);
        if(floorRecord != null){
            return FloorMap.toDomain(floorRecord);
        } else {
        return null;
        }
    }

    public async findAll(): Promise<Array<Floor>> {
        const floors = await this.floorSchema.find();
        return floors.map((floor) => FloorMap.toDomain(floor));
    }

    public async findByBuildingCodeAndFloorNumber(buildingCode: string, floorNumber: number): Promise<Floor> {
        const query = { buildingCode: buildingCode, floorNumber: floorNumber};
        const floorRecord = await this.floorSchema.findOne(query as FilterQuery<IFloorPersistence & Document>);

        if(floorRecord != null){
            return FloorMap.toDomain(floorRecord);
        } else {
        return null;
        }
    }

    public async findByBuildingCode(buildingCode: string): Promise<Array<Floor>> {
        const query = {buildingCode: buildingCode};
        const floors = await this.floorSchema.find(query as FilterQuery<IFloorPersistence & Document>);
        if (floors != null){
            return floors.map((floor) => FloorMap.toDomain(floor));
        } else {
            return null;
        }
    }
}
