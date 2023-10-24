import { Mapper } from "../core/infra/Mapper";

import { Document, Model } from 'mongoose';
import { ILiftPersistence } from '../dataschema/ILiftPersistence';

import ILiftDTO from "../dto/ILiftDTO";
import { Lift } from "../domain/lift";

import { UniqueEntityID} from "../core/domain/UniqueEntityID";


export class LiftMap extends Mapper<Lift> {
    public static toDTO(lift: Lift): ILiftDTO{
        return{
            buildingCode: lift.buildingCode,
            liftCode: lift.liftCode,
            floorIds: lift.floorIds,
            brand: lift.brand,
            model: lift.model,
            serialNumber: lift.serialNumber,
            description: lift.description,
        } as ILiftDTO;
    }

    public static toDomain (lift: any | Model<ILiftPersistence & Document>): Lift{
        const liftOrError = Lift.create(
            lift,
            new UniqueEntityID(lift.domainId)
        );

        liftOrError.isFailure ? console.log(liftOrError.error) : '';

        return liftOrError.isSuccess ? liftOrError.getValue() : null;
    }

    public static toPersistence (lift: Lift): any {
        return{
            domainId: lift.id.toString(),
            buildingCode: lift.buildingCode,
            liftCode: lift.liftCode,
            floorIds: lift.floorIds,
            brand: lift.brand,
            model: lift.model,
            serialNumber: lift.serialNumber,
            description: lift.description,
            
        }
    }

    public static listToDTO(liftList: Lift[]): ILiftDTO[]{
        let result: ILiftDTO[] = [];
        liftList.forEach((lift) => {
            result.push(LiftMap.toDTO(lift));
        });
        return result;
    }
}