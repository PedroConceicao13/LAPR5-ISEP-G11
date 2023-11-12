import { Mapper } from "../core/infra/Mapper";

import { Document, Model } from 'mongoose';
import { IFloorPersistence } from '../dataschema/IFloorPersistence';

import IFloorDTO from "../dto/IFloorDTO";
import { Floor } from "../domain/floor/floor";

import { UniqueEntityID} from "../core/domain/UniqueEntityID";


export class FloorMap extends Mapper<Floor> {
    public static toDTO(floor: Floor): IFloorDTO{
        return{
            domain_id: floor.domain_id.toString(),
            floorNumber: floor.floorNumber,
            length: floor.length,
            width: floor.width,
            buildingCode: floor.buildingCode,
            description: floor.description,
        } as IFloorDTO;
    }

    public static toDomain (floor: any | Model<IFloorPersistence & Document>): Floor{
        const floorOrError = Floor.create(
            floor,
            new UniqueEntityID(floor.domainId)
        );

        floorOrError.isFailure ? console.log(floorOrError.error) : '';

        return floorOrError.isSuccess ? floorOrError.getValue() : null;
    }

    public static toPersistence (floor: Floor): any {
        return{
            domainId: floor.domain_id.toString(),
            floorNumber: floor.floorNumber,
            length: floor.length,
            width: floor.width,
            buildingCode: floor.buildingCode,
            description: floor.description,
        }
    }

    public static listToDTO(floorList: Floor[]): IFloorDTO[]{
        let result: IFloorDTO[] = [];
        floorList.forEach((floor) => {
            result.push(FloorMap.toDTO(floor));
        });
        return result;
    }
}
