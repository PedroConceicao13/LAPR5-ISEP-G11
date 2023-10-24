import { Service, Inject } from 'typedi';

import IBuildingRepo from '../services/IRepos/IBuildingRepo';
import { Building } from '../domain/building';
import { BuildingId } from '../domain/buildingId';
import { BuildingMap } from '../mappers/BuildingMap';

import { Document, FilterQuery, Model } from 'mongoose';
import { IBuildingPersistence } from '../dataschema/IBuildingPersistence';
import { Filter } from 'mongodb';

@Service()
export default class BuildingRepo implements IBuildingRepo{
    private models: any;

    constructor(
        @Inject('buildingSchema') private buildingSchema : Model<IBuildingPersistence & Document>,
    ){}

    private createBaseQuery (): any {
        return{
            where: {},
        }
    }

    public async exists(building: Building): Promise<boolean> {
        
        const idX = building.id instanceof BuildingId ? (<BuildingId>building.id).toValue() : building.id;
    
        const query = { domainId: idX};
        const buildingDocument = await this.buildingSchema.findOne(query as FilterQuery<IBuildingPersistence & Document>);
    
        return !!buildingDocument === true;
    
    }

    public async save(building: Building): Promise<Building> {
        const query = { domainId: building.id.toString()};

        const buildingDocument = await this.buildingSchema.findOne(query);

        try{
            if(buildingDocument === null){
                const rawBuilding: any = BuildingMap.toPersistence(building);

                console.log(rawBuilding)

                const buildingCreated = await this.buildingSchema.create(rawBuilding);

                return BuildingMap.toDomain(buildingCreated);
            } else {
                buildingDocument.buildingCode = building.buildingCode;
                buildingDocument.name = building.name;
                buildingDocument.maxLength = building.maxLength;
                buildingDocument.maxWidth = building.maxWidth;
                buildingDocument.description = building.description;
                await buildingDocument.save();

                return building;
            }
        } catch (err){
            throw err;
        }
    }

    public async findByDomainId(buildingId: BuildingId | string): Promise<Building> {
        const query = { domainId: buildingId};
        const buildingRecord = await this.buildingSchema.findOne(query as FilterQuery<IBuildingPersistence & Document>);

        if(buildingRecord === null){
            return BuildingMap.toDomain(buildingRecord);
        }
        else{
            return null;
        }
    }

    // For commit identification purposes only
    public async findAll(): Promise<Array<Building>> {
        
        const buildingRecord = await this.buildingSchema.find();

        if(buildingRecord === null){
            return null;
        }
        else{
            return buildingRecord.map((item) => BuildingMap.toDomain(item));
        }
    }

    public async findByCode(buildingCode: string): Promise<Building> {
        const query = { buildingCode: buildingCode};
        const buildingRecord = await this.buildingSchema.findOne(query as FilterQuery<IBuildingPersistence & Document>);
        if(buildingRecord === null){
            return null;
        }
        else{
            return BuildingMap.toDomain(buildingRecord);
        }
    }
}