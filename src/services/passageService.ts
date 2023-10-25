import {Inject, Service} from "typedi";
import IPassageService from "./IServices/IPassageService";
import config from "../../config";
import IFloorRepo from "./IRepos/IFloorRepo";
import IPassageRepo from "./IRepos/IPassageRepo";
import PassageDTO from "../dto/IPassageDTO";
import {Result} from "../core/logic/Result";
import {Passage} from "../domain/passage";
import {PassageMap} from "../mappers/PassageMap";
import FloorDTO from "../dto/IFloorDTO";
import { FloorMap } from "../mappers/FloorMap";
import IFloorDTO from "../dto/IFloorDTO";

@Service()
export default class PassageService implements IPassageService {
  constructor(
    @Inject(config.repos.passage.name) private passageRepo: IPassageRepo,
    @Inject(config.repos.floor.name) private floorRepo: IFloorRepo
  ) {
  }

  public async createPassage(passageDTO: PassageDTO): Promise<Result<PassageDTO>> {
    try {
      await this.globalValidation(passageDTO);

      const passageOrError = await Passage.create(passageDTO);

      if (passageOrError.isFailure) {
        return Result.fail<PassageDTO>(passageOrError.errorValue());
      }

      const savedPassage = await this.passageRepo.save(passageOrError.getValue());

      const passageDTOResult = PassageMap.toDTO(savedPassage) as PassageDTO;
      return Result.ok<PassageDTO>(passageDTOResult);
    } catch (e) {
      return Result.fail<PassageDTO>(e);
    }
  }

  public async editPassage(passageId: string, passageDTO: PassageDTO): Promise<Result<PassageDTO>> {
    // check if passage exists
    const passage = await this.passageRepo.findById(passageId);
    if (passage === null) return Result.fail<PassageDTO>("Passage not found");

    const editedPassage = passage.edit(passageDTO);
    if (editedPassage.isFailure) {
      return Result.fail<PassageDTO>(editedPassage.errorValue());
    }

    await this.globalValidation(PassageMap.toDTO(editedPassage.getValue()));

    await this.passageRepo.save(editedPassage.getValue());

    const editedPassageDTO = PassageMap.toDTO(editedPassage.getValue());
    return Result.ok<PassageDTO>(editedPassageDTO);
  }

  public async listAllPassages(): Promise<Result<PassageDTO[]>> {
    try {
      const passages = await this.passageRepo.findAll();
      const passagesDTO = passages.map((passage) => PassageMap.toDTO(passage) as PassageDTO);
      return Result.ok<PassageDTO[]>(passagesDTO);
    } catch (e) {
      return Result.fail<PassageDTO[]>(e);
    }
  }

  public async listFloorsWithPassages(): Promise<Result<FloorDTO[]>> {

    try{
      const floors: FloorDTO[] = [];
      const listAllPassages = await this.listAllPassages();
      for(let i = 0; i < listAllPassages.getValue().length; i++){

        const passage = listAllPassages.getValue()[i];
        const floorA = await this.floorRepo.findByBuildingCodeAndFloorNumber(passage.buildingA, passage.floorA);
        const floorB = await this.floorRepo.findByBuildingCodeAndFloorNumber(passage.buildingB, passage.floorB);

        if(floorA != null && floorB != null){
          const floorADTO = FloorMap.toDTO(floorA) as IFloorDTO;
          const floorBDTO = FloorMap.toDTO(floorB) as IFloorDTO;
          
          if(!floors.includes(floorADTO)) floors.push(floorADTO);
          if(!floors.includes(floorBDTO)) floors.push(floorBDTO);
        }
       
    }
    return Result.ok<FloorDTO[]>(floors);
    } catch (e) {
      return Result.fail<FloorDTO[]>(e);
    }

  }

  private async globalValidation(passageDTO: PassageDTO): Promise<void> {
    // check if building A and building B are different
    if (passageDTO.buildingA === passageDTO.buildingB) throw new Error("Passage cannot be created between floors of the same building");

    // check if floor A exists
    const floorAOrError = await this.floorRepo.findByBuildingCodeAndFloorNumber(passageDTO.buildingA, passageDTO.floorA);
    if (floorAOrError === null) throw new Error("Floor A not found");

    // check if floor B exists
    const floorBOrError = await this.floorRepo.findByBuildingCodeAndFloorNumber(passageDTO.buildingB, passageDTO.floorB);
    if (floorBOrError === null) throw new Error("Floor B not found");
  }
}


