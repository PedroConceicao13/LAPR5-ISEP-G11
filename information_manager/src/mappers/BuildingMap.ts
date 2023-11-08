import { Mapper } from "../core/infra/Mapper";

import { Document, Model } from 'mongoose';
import { IBuildingPersistence } from '../dataschema/IBuildingPersistence';

import IBuildingDTO from "../dto/IBuildingDTO";
import { Building } from "../domain/building/building";

import { UniqueEntityID} from "../core/domain/UniqueEntityID";

export class BuildingMap extends Mapper<Building> {

    public static toDTO(building: Building): IBuildingDTO{
        return{
            buildingCode: building.buildingCode,
            name: building.name,
            maxLength: building.maxLength,
            maxWidth: building.maxWidth,
            description: building.description
        } as IBuildingDTO;
    }

    public static toDomain (building: any | Model<IBuildingPersistence & Document>): Building{
        const buildingOrError = Building.create(
            building,
            new UniqueEntityID(building.domainId)
        );

        buildingOrError.isFailure ? console.log(buildingOrError.error) : '';

        return buildingOrError.isSuccess ? buildingOrError.getValue() : null;
    }

    public static toPersistence (building: Building): any {
        return{
            domainId: building.id.toString(),
            buildingCode : building.buildingCode,
            name: building.name,
            maxLength: building.maxLength,
            maxWidth: building.maxWidth,
            description: building.description
        }
    }
}
