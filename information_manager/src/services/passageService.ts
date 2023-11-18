import { Inject, Service } from "typedi";
import IPassageService from "./IServices/IPassageService";
import config from "../../config";
import IFloorRepo from "./IRepos/IFloorRepo";
import IPassageRepo from "./IRepos/IPassageRepo";
import PassageDTO from "../dto/IPassageDTO";
import { Result } from "../core/logic/Result";
import { Passage } from "../domain/passage/passage";
import { PassageMap } from "../mappers/PassageMap";
import FloorDTO from "../dto/IFloorDTO";
import IFloorDTO from "../dto/IFloorDTO";
import { FloorMap } from "../mappers/FloorMap";
import IBuildingRepo from "./IRepos/IBuildingRepo";
import InputPassageDTO from "../dto/IInputPassageDTO";
import {FloorWithPassagesDTO} from "../dto/IFloorWithPassagesDTO";

@Service()
export default class PassageService implements IPassageService {
  constructor(
    @Inject(config.repos.passage.name) private passageRepo: IPassageRepo,
    @Inject(config.repos.floor.name) private floorRepo: IFloorRepo,
    @Inject(config.repos.building.name) private buildingRepo: IBuildingRepo
  ) {
  }

  public async createPassage(passageDTO: InputPassageDTO): Promise<Result<PassageDTO>> {
    try {
      await this.globalValidation(passageDTO);

      const passageOrError = await Passage.create(passageDTO);
      if (passageOrError.isFailure) {
        return Result.fail<PassageDTO>(passageOrError.errorValue());
      }

      await this.passageRepo.save(passageOrError.getValue());

      const floorA = await this.floorRepo.findByDomainId(passageDTO.floorAId);
      const floorB = await this.floorRepo.findByDomainId(passageDTO.floorBId);

      const passageDTOResult = await PassageMap.toDTO(passageOrError.getValue(), floorA, floorB) as PassageDTO;
      return Result.ok<PassageDTO>(passageDTOResult);
    } catch (e) {
      return Result.fail<PassageDTO>(e.message);
    }
  }

  public async editPassage(passageId: string, passageDTO: InputPassageDTO): Promise<Result<PassageDTO>> {
    try {
      // check if passage exists
      const passage = await this.passageRepo.findById(passageId);
      if (passage === null) return Result.fail<PassageDTO>("Passage not found");

      const floorAId = passageDTO.floorAId ?? passage.floorAId;
      const floorBId = passageDTO.floorBId ?? passage.floorBId;

      await this.globalValidation({ floorAId, floorBId });

      const editedPassage = passage.edit(passageDTO);
      if (editedPassage.isFailure) {
        return Result.fail<PassageDTO>(editedPassage.errorValue());
      }

      await this.passageRepo.save(editedPassage.getValue());

      const floorA = await this.floorRepo.findByDomainId(floorAId);
      const floorB = await this.floorRepo.findByDomainId(floorBId);

      const editedPassageDTO = await PassageMap.toDTO(editedPassage.getValue(), floorA, floorB);
      return Result.ok<PassageDTO>(editedPassageDTO);
    } catch (e) {
      return Result.fail<PassageDTO>(e.message);
    }
  }

  public async listAllPassages(): Promise<Result<PassageDTO[]>> {
    try {
      const passages = await this.passageRepo.findAll();

      let passagesDTO: PassageDTO[] = [];
      for (let passage of passages) {
        const floorA = await this.floorRepo.findByDomainId(passage.floorAId);
        const floorB = await this.floorRepo.findByDomainId(passage.floorBId);
        if (floorA == null || floorB == null) continue;

        passagesDTO.push(await PassageMap.toDTO(passage, floorA, floorB));
      }

      return Result.ok<PassageDTO[]>(passagesDTO);
    } catch (e) {
      return Result.fail<PassageDTO[]>(e);
    }
  }

  public async listPassagesBetweenBuildings(buildingCodeA: string, buildingCodeB: string): Promise<Result<PassageDTO[]>> {
    try {
      // check if building A and B are different
      if (buildingCodeA === buildingCodeB) return Result.fail<PassageDTO[]>('There are no passages between the same building');

      // check if building A exists
      const buildingA = await this.buildingRepo.findByCode(buildingCodeA);
      if (buildingA === null) return Result.fail<PassageDTO[]>('Building A not found');

      // check if building B exists
      const buildingB = await this.buildingRepo.findByCode(buildingCodeB);
      if (buildingB === null) return Result.fail<PassageDTO[]>('Building B not found');

      const result: Passage[] = [];
      const allPassages = await this.passageRepo.findAll();
      for (let passage of allPassages) {
        const passageBuildingA = (await this.floorRepo.findByDomainId(passage.floorAId)).buildingCode;
        const passageBuildingB = (await this.floorRepo.findByDomainId(passage.floorBId)).buildingCode;

        if (
          (passageBuildingA === buildingCodeA || passageBuildingA === buildingCodeB)
          && (passageBuildingB === buildingCodeA || passageBuildingB === buildingCodeB)
        ) {
          // add passage to result
          result.push(passage);
        }
      }

      const passagesDTO = await Promise.all(result.map(async (passage) => PassageMap.toDTO(
        passage,
        await this.floorRepo.findByDomainId(passage.floorAId),
        await this.floorRepo.findByDomainId(passage.floorBId)
      )));
      return Result.ok<PassageDTO[]>(passagesDTO);
    } catch (e) {
      return Result.fail<PassageDTO[]>(e);
    }
  }

  // @ts-ignore
  public async listFloorsWithPassages(buildingCode: string): Promise<Result<FloorWithPassagesDTO[]>> {
    try {
      const floors: FloorWithPassagesDTO[] = [];
      const listAllPassages = await this.passageRepo.findAll();
      for (let i = 0; i < listAllPassages.length; i++) {

        const passage = listAllPassages[i];
        const floorA = await this.floorRepo.findByDomainId(passage.floorAId);
        const floorB = await this.floorRepo.findByDomainId(passage.floorBId);

        if (floorA != null && floorB != null) {
          const floorADTO = FloorMap.toDTO(floorA) as IFloorDTO;
          const floorBDTO = FloorMap.toDTO(floorB) as IFloorDTO;

          if (floorADTO.buildingCode === buildingCode){
            if (!floors.find(f => f.floorNumber === floorADTO.floorNumber)) {
              floors.push({
                floorNumber: floorADTO.floorNumber,
                buildingCode: floorADTO.buildingCode,
                description: floorADTO.description,
                passages: listAllPassages.filter(p => (p.floorAId === floorADTO.domain_id && floorBDTO.buildingCode !== buildingCode) ||
                  (p.floorBId === floorADTO.domain_id && floorADTO.buildingCode !== buildingCode)).map(p => ({
                  passageId: p.id.toString(),
                  buildingCodeA: floorADTO.buildingCode,
                  buildingCodeB: floorBDTO.buildingCode,
                  floorNumberA: floorADTO.floorNumber,
                  floorNumberB: floorBDTO.floorNumber
                }))
              });
            }
          }
        }
      }
      return Result.ok<FloorWithPassagesDTO[]>(floors);
    } catch (e) {
      return Result.fail<FloorWithPassagesDTO[]>(e);
    }
  }


  private async globalValidation(passageDTO: InputPassageDTO): Promise<void> {
    // check if floor A exists
    const floorAOrError = await this.floorRepo.findByDomainId(passageDTO.floorAId);
    if (floorAOrError === null) throw new Error("Floor A not found");

    // check if floor B exists
    const floorBOrError = await this.floorRepo.findByDomainId(passageDTO.floorBId);
    if (floorBOrError === null) throw new Error("Floor B not found");

    // check if building A and building B are different
    if (floorAOrError.buildingCode === floorBOrError.buildingCode) throw new Error("Passage cannot be created between floors of the same building");

    // check if already exists
    const passage = await this.passageRepo.findByFloors(passageDTO.floorAId, passageDTO.floorBId);
    if (passage != null) throw new Error("Passage already exists");
  }
}
