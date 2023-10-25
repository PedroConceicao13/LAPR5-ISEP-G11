import {Service , Inject} from 'typedi';
import config from "../../config";
import ILiftDTO from '../dto/ILiftDTO';
import { Lift } from "../domain/lift";
import ILiftRepo from '../services/IRepos/ILiftRepo';
import ILiftService from './IServices/ILiftService';
import { Result } from "../core/logic/Result";
import { LiftMap } from "../mappers/LiftMap";
import { emit } from 'process';
import IBuildingRepo from './IRepos/IBuildingRepo';
import IFloorRepo from './IRepos/IFloorRepo';


@Service()
export default class LiftService implements ILiftService {
    constructor(
        @Inject(config.repos.lift.name) private liftRepo : ILiftRepo,
        @Inject(config.repos.building.name) private buildingRepo : IBuildingRepo,
        @Inject(config.repos.floor.name) private floorRepo : IFloorRepo
    ){}

    public async getLift( liftId: string): Promise<Result<ILiftDTO>> {
        try{
            const lift = await this.liftRepo.findByDomainId(liftId);

            if(lift === null){
                return Result.fail<ILiftDTO>("Lift not found");
            }
            else{
                const liftDTOResult = LiftMap.toDTO( lift ) as ILiftDTO;
                return Result.ok<ILiftDTO>(liftDTOResult)
            }
        } catch (e){
            throw e;
        }
    }

    public async createLift(liftDTO: ILiftDTO): Promise<Result<ILiftDTO>> {
        try {
            const buildingOrError = await this.buildingRepo.findByCode(liftDTO.buildingCode); 
            if (buildingOrError === null) {
                throw new Error("Building not found");
            }
            
            for (let i = 0; i < liftDTO.floorIds.length; i++) {
                const floorOrError = await this.floorRepo.findByDomainId(liftDTO.floorIds[i]);
                console.log(floorOrError);
                if (floorOrError === null) {
                    throw new Error("Floor not found");
                }
            }

            const liftOrError = await Lift.create(liftDTO);

            if (liftOrError.isFailure) {
                return Result.fail<ILiftDTO>(liftOrError.errorValue());
            }

            const liftResult = liftOrError.getValue();
            console.log(liftResult);
            await this.liftRepo.save(liftResult);

            const liftDTOResult = LiftMap.toDTO(liftResult) as ILiftDTO;
            return Result.ok<ILiftDTO>(liftDTOResult)
        } catch (e) {
            throw e;
        }
    }

    public async editLift(liftDTO: ILiftDTO, domainID: string): Promise<Result<ILiftDTO>> {
        try{
            const lift = await this.liftRepo.findByDomainId(domainID);
            if(lift === null){
                console.log("Lift not found");
                return Result.fail<ILiftDTO>("Lift not found");
            }
            else{
                Lift.edit(lift, liftDTO);
                await this.liftRepo.save(lift);

                const liftDTOResult = LiftMap.toDTO( lift ) as ILiftDTO;
            
                return Result.ok<ILiftDTO>(liftDTOResult)
            }
        } catch (e){
            throw e;
        }
    }

    public async listLiftsOfABuilding(buildingCode: string): Promise<Result<ILiftDTO[]>> {
        try{
            const lifts = await this.liftRepo.findByBuildingCode(buildingCode);

            if(lifts === null){
                return Result.fail<ILiftDTO[]>("Building not found");
            }
            else{
                const liftDTOResult = LiftMap.listToDTO( lifts ) as ILiftDTO[];
                console.log(liftDTOResult);
                return Result.ok<ILiftDTO[]>(liftDTOResult)
            }
        } catch (e){
            throw e;
        }
    }

}