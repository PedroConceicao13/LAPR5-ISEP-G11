import {Inject, Service} from 'typedi';
import config from "../../config";
import ILiftDTO from '../dto/ILiftDTO';
import {Lift} from "../domain/lift";
import ILiftRepo from '../services/IRepos/ILiftRepo';
import ILiftService from './IServices/ILiftService';
import {Result} from "../core/logic/Result";
import {LiftMap} from "../mappers/LiftMap";
import IBuildingRepo from './IRepos/IBuildingRepo';
import IFloorRepo from './IRepos/IFloorRepo';


@Service()
export default class LiftService implements ILiftService {
  constructor(
    @Inject(config.repos.lift.name) private liftRepo: ILiftRepo,
    @Inject(config.repos.building.name) private buildingRepo: IBuildingRepo,
    @Inject(config.repos.floor.name) private floorRepo: IFloorRepo
  ) {
  }

  public async createLift(liftDTO: ILiftDTO): Promise<Result<ILiftDTO>> {
    try {
      if (!liftDTO) return Result.fail<ILiftDTO>("LiftDTO is null/undefined");

      const buildingOrError = await this.buildingRepo.findByCode(liftDTO.buildingCode);
      if (!buildingOrError) {
        return Result.fail("Building not found");
      }

      for (let i = 0; i < liftDTO.floorIds.length; i++) {
        const floorOrError = await this.floorRepo.findByDomainId(liftDTO.floorIds[i]);
        console.log(floorOrError);
        if (!floorOrError) {
          return Result.fail("Floor not found");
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
      return Result.fail<ILiftDTO>(e);
    }
  }

  public async editLift(liftDTO: ILiftDTO, domainID: string): Promise<Result<ILiftDTO>> {
    try {
      if (!liftDTO) return Result.fail<ILiftDTO>("LiftDTO is null/undefined")

      const lift = await this.liftRepo.findByDomainId(domainID);
      if (!lift) {
        return Result.fail<ILiftDTO>("Lift not found");
      }

      lift.edit(liftDTO);
      await this.liftRepo.save(lift);

      const liftDTOResult = LiftMap.toDTO(lift) as ILiftDTO;

      return Result.ok<ILiftDTO>(liftDTOResult)
    } catch (e) {
      return Result.fail<ILiftDTO>(e);
    }
  }

  public async listLiftsOfABuilding(buildingCode: string): Promise<Result<ILiftDTO[]>> {
    try {
      if (!buildingCode) return Result.fail<ILiftDTO[]>("Building code is null/undefined")

      const lifts = await this.liftRepo.findByBuildingCode(buildingCode);

      if (!lifts) {
        return Result.fail<ILiftDTO[]>("Building not found");
      }

      const liftDTOResult = LiftMap.listToDTO(lifts) as ILiftDTO[];
      return Result.ok<ILiftDTO[]>(liftDTOResult)
    } catch (e) {
      return Result.fail<ILiftDTO[]>(e);
    }
  }
}
