import {Service , Inject} from 'typedi';
import config from "../../config";
import IFloorDTO from '../dto/IFloorDTO';
import { Floor } from "../domain/floor";
import IFloorRepo from '../services/IRepos/IFloorRepo';
import IFloorService from './IServices/IFloorService';
import { Result } from "../core/logic/Result";
import { FloorMap } from "../mappers/FloorMap";
import { emit } from 'process';
import IBuildingRepo from './IRepos/IBuildingRepo';


@Service()
export default class FloorService implements IFloorService {
    constructor(
        @Inject(config.repos.floor.name) private floorRepo : IFloorRepo,
        @Inject(config.repos.building.name) private buildingRepo : IBuildingRepo
    ){}

    public async getFloor( floorId: string): Promise<Result<IFloorDTO>> {
        try{
            const floor = await this.floorRepo.findByDomainId(floorId);

            if(floor === null){
                return Result.fail<IFloorDTO>("Floor not found");
            }
            else{
                const floorDTOResult = FloorMap.toDTO( floor ) as IFloorDTO;
                return Result.ok<IFloorDTO>(floorDTOResult)
            }
        } catch (e){
            throw e;
        }
    }

    public async createFloor(floorDTO: IFloorDTO): Promise<Result<IFloorDTO>> {
        try{
            const buildingOrError = await this.buildingRepo.findByCode(floorDTO.buildingCode);
            if (buildingOrError === null){
                throw new Error("Building not found");
            }
            const floorOrError = await Floor.create(floorDTO);

            if(floorOrError.isFailure){
                return Result.fail<IFloorDTO>(floorOrError.errorValue());
            }

            const floorResult = floorOrError.getValue();

            await this.floorRepo.save(floorResult);

            const floorDTOResult = FloorMap.toDTO( floorResult) as IFloorDTO;
            return Result.ok<IFloorDTO>(floorDTOResult)
        } catch (e){
            throw e;
        }
    }

    public async editFloor(floorDTO: IFloorDTO, buildingCode: string, floorNumber: number,): Promise<Result<IFloorDTO>> {
        try{
            const floor = await this.floorRepo.findByBuildingCodeAndFloorNumber(buildingCode, floorNumber);
            if(floor === null){
                return Result.fail<IFloorDTO>("Floor not found");
            }
            else{
                floor.floorNumber = floorDTO.floorNumber ?? floor.floorNumber;
                floor.length = floorDTO.length ?? floor.length;
                floor.width = floorDTO.width ?? floor.width;
                floor.description = floorDTO.description ?? floor.description;


                await this.floorRepo.save(floor);

                const floorDTOResult = FloorMap.toDTO( floor ) as IFloorDTO;
            
                return Result.ok<IFloorDTO>(floorDTOResult)
            }
        } catch (e){
            throw e;
        }
    }

        public async listFloorsOfABuilding(buildingCode: string): Promise<Result<IFloorDTO[]>> {
            try{
                const floors = await this.floorRepo.findByBuildingCode(buildingCode);
    
                if(floors === null){
                    return Result.fail<IFloorDTO[]>("Building not found");
                }
                else{
                    const floorDTOResult = FloorMap.listToDTO( floors ) as IFloorDTO[];
                    console.log(floorDTOResult);
                    return Result.ok<IFloorDTO[]>(floorDTOResult)
                }
            } catch (e){
                throw e;
            }
    }
}