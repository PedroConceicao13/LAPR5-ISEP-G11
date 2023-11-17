import {Inject, Service} from 'typedi';
import config from "../../config";
import ILiftDTO from '../dto/ILiftDTO';
import {Lift} from "../domain/lift/lift";
import ILiftRepo from './IRepos/ILiftRepo';
import ILiftService from './IServices/ILiftService';
import {Result} from "../core/logic/Result";
import {LiftMap} from "../mappers/LiftMap";
import IBuildingRepo from './IRepos/IBuildingRepo';
import IFloorRepo from './IRepos/IFloorRepo';
import {toString} from "lodash";
import {UniqueEntityID} from "../core/domain/UniqueEntityID";
import IRoomDTO from "../dto/IRoomDTO";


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

      if (liftDTO.brand && !liftDTO.model) {
        return Result.fail<ILiftDTO>("Model is required");
      }

      const buildingOrError = await this.buildingRepo.findByCode(liftDTO.buildingCode);
      if (!buildingOrError) {
        return Result.fail("Building not found");
      }

      for (let i = 0; i < liftDTO.floorIds.length; i++) {
        const floorOrError = await this.floorRepo.findByDomainId(liftDTO.floorIds[i]);
        if (!floorOrError) {
          return Result.fail("Floor not found");
        }
      }
      const liftOrError = await Lift.create(liftDTO);

      if (liftOrError.isFailure) {
        return Result.fail<ILiftDTO>(liftOrError.errorValue());
      }

      const liftResult = liftOrError.getValue();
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

  public async listLiftFloors(domainID: string): Promise<Result<string[]>> {
    try {
      if (!domainID) return Result.fail<string[]>("Domain ID is null/undefined")

      const lift = await this.liftRepo.findByDomainId(domainID);

      if (!lift) {
        return Result.fail<string[]>("Lift not found");
      }

      return Result.ok<string[]>(lift.floorIds)
    } catch (e) {
      return Result.fail<string[]>(e);
    }
  }



  public async listLifts(): Promise<Result<ILiftDTO[]>> {
    try {
      const lifts = await this.liftRepo.findAll();

      const liftsDTO: Array<ILiftDTO> = [];
      if (lifts.length === 0) {
        return Result.fail<Array<ILiftDTO>>("No lifts found");
      }
      for (const lift of lifts) {
        const idList = Array<string>();
        for (const floorId of lift.floorIds) {
          let floor = await this.floorRepo.findByDomainId(floorId.toString());
          console.log(floor);
          let str = floor.buildingCode + toString(floor.floorNumber);
          let id = new UniqueEntityID(str);
          console.log(id);
          idList.push(id.toString());
        }

          let liftDTODecoy = {
            domain_id: lift.id.toString(),
            buildingCode: lift.buildingCode,
            liftCode: lift.liftCode,
            floorIds: idList,
            brand: lift.brand,
            model: lift.model,
            serialNumber: lift.serialNumber,
            description: lift.description
          };
          // @ts-ignore
          liftsDTO.push(liftDTODecoy);
      }
      return Result.ok<Array<ILiftDTO>>(liftsDTO);
   } catch (e) {
      throw e;
   }
  }
}
