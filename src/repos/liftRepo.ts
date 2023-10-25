import { Service , Inject } from 'typedi';
import ILiftRepo from '../services/IRepos/ILiftRepo';
import { Lift } from "../domain/lift";
import { LiftId } from '../domain/liftId';
import { LiftMap } from '../mappers/LiftMap';

import { Document, FilterQuery, Model } from 'mongoose';
import { ILiftPersistence } from '../dataschema/ILiftPersistence';
import { Filter } from 'mongodb';

@Service()
export default class LiftRepo implements ILiftRepo{
    private models: any;

    constructor(
        @Inject('liftSchema') private liftSchema : Model<ILiftPersistence & Document>,
    ){}

    private createBaseQuery (): any {
        return{
            where: {},
        }
    }
    public async exists(lift: Lift): Promise<boolean> {
            
            const idX = lift.id instanceof LiftId ? (<LiftId>lift.id).toValue() : lift.id;
        
            const query = { domainId: idX};
            const liftDocument = await this.liftSchema.findOne(query as FilterQuery<ILiftPersistence & Document>);
        
            return !!liftDocument === true;
    }

    public async save(lift: Lift): Promise<Lift> {
        const query = { domainId: lift.id.toString()};

        const liftDocument = await this.liftSchema.findOne(query);

        try{
            if(liftDocument === null){
                const rawLift: any = LiftMap.toPersistence(lift);

                console.log(rawLift)

                const liftCreated = await this.liftSchema.create(rawLift);

                return LiftMap.toDomain(liftCreated);
            } else {
                liftDocument.buildingCode = lift.buildingCode;
                liftDocument.liftCode = lift.liftCode;
                liftDocument.floorIds = lift.floorIds;
                liftDocument.brand = lift.brand;
                liftDocument.model = lift.model;
                liftDocument.serialNumber = lift.serialNumber;
                liftDocument.description = lift.description;
                await liftDocument.save();
                
                return lift;
            }
        } catch (err){
            throw err;
        }
    }
    public async findByDomainId(liftId: LiftId | string): Promise<Lift> {
        const query = { domainId: liftId};
        const liftRecord = await this.liftSchema.findOne(query as FilterQuery<ILiftPersistence & Document>);

        if(liftRecord != null){
            return LiftMap.toDomain(liftRecord);
        } else {
        return null;
        }
    }

    public async findByBuildingCode(buildingCode: string): Promise<Lift[]> {
        const query = { buildingCode: buildingCode};
        const liftRecord = await this.liftSchema.find(query as FilterQuery<ILiftPersistence & Document>);

        if(liftRecord != null){
            return liftRecord.map((lift) => {
                return LiftMap.toDomain(lift);
            });
        } else {
        return null;
        }
    }

    public async findAll(): Promise<Array<Lift>> {
        const lifts = await this.liftSchema.find();
        return lifts.map((lift) => LiftMap.toDomain(lift));
    }

    public async findByBuildingCodeAndFloorId(buildingCode: string, floorId: string): Promise<Lift[]> {
        const query = { buildingCode: buildingCode, floorIds: floorId};
        const liftRecord = await this.liftSchema.find(query as FilterQuery<ILiftPersistence & Document>);

        if(liftRecord != null){
            return liftRecord.map((lift) => {
                return LiftMap.toDomain(lift);
            });
        } else {
        return null;
        }
    }


}