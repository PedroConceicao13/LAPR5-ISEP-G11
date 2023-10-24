import {Inject, Service} from "typedi";
import IPassageService from "./IServices/IPassageService";
import config from "../../config";
import IFloorRepo from "./IRepos/IFloorRepo";
import IPassageRepo from "./IRepos/IPassageRepo";
import PassageDTO from "../dto/IPassageDTO";
import {Result} from "../core/logic/Result";
import {Passage} from "../domain/passage";
import {PassageMap} from "../mappers/PassageMap";

@Service()
export default class PassageService implements IPassageService {
  constructor(
    @Inject(config.repos.passage.name) private passageRepo: IPassageRepo,
    @Inject(config.repos.floor.name) private floorRepo: IFloorRepo
  ) {
  }

  public async createPassage(passageDTO: PassageDTO): Promise<Result<PassageDTO>> {
    // check if building A and building B are different
    if (passageDTO.buildingA === passageDTO.buildingB) throw new Error("Passage cannot be created between floors of the same building");

    // check if floor A exists
    const floorAOrError = await this.floorRepo.findByBuildingCodeAndFloorNumber(passageDTO.buildingA, passageDTO.floorA);
    if (floorAOrError === null) {
      throw new Error("Floor A not found");
    }

    // check if floor B exists
    const floorBOrError = await this.floorRepo.findByBuildingCodeAndFloorNumber(passageDTO.buildingB, passageDTO.floorB);
    if (floorBOrError === null) {
      throw new Error("Floor B not found");
    }

    const passageOrError = await Passage.create(passageDTO);

    if (passageOrError.isFailure) {
      return Result.fail<PassageDTO>(passageOrError.errorValue());
    }

    const savedPassage = await this.passageRepo.save(passageOrError.getValue());

    const passageDTOResult = PassageMap.toDTO(savedPassage) as PassageDTO;
    return Result.ok<PassageDTO>(passageDTOResult);
  }
}
