import { Service, Inject } from 'typedi';
import config from "../../config";
import IBuildingDTO from '../dto/IBuildingDTO';
import { Building } from "../domain/building";
import IBuildingRepo from '../services/IRepos/IBuildingRepo';
import IBuildingService from './IServices/IBuildingService';
import { Result } from "../core/logic/Result";
import { BuildingMap } from "../mappers/BuildingMap";
import IFloorRepo from '../services/IRepos/IFloorRepo';

@Service()
export default class BuildingService implements IBuildingService {
    constructor(
        @Inject(config.repos.building.name) private buildingRepo : IBuildingRepo,
        @Inject(config.repos.floor.name) private floorRepo : IFloorRepo
    ){}

    // For commit identification purposes only
    public async getBuilding( buildingId: string): Promise<Result<IBuildingDTO>> {
        try{
            const building = await this.buildingRepo.findByDomainId(buildingId);

            if(building === null){
                return Result.fail<IBuildingDTO>("Building not found");
            }
            else{
                const buildingDTOResult = BuildingMap.toDTO( building ) as IBuildingDTO;
                return Result.ok<IBuildingDTO>(buildingDTOResult)
            }
        } catch (e){
            throw e;
        }
    }

    public async createBuilding(buildingDTO: IBuildingDTO): Promise<Result<IBuildingDTO>> {
        try{
            const buildingOrError = await Building.create(buildingDTO);

            if(buildingOrError.isFailure){
                return Result.fail<IBuildingDTO>(buildingOrError.errorValue());
            }

            const buildingResult = buildingOrError.getValue();

            await this.buildingRepo.save(buildingResult);

            const buildingDTOResult = BuildingMap.toDTO( buildingResult) as IBuildingDTO;
            return Result.ok<IBuildingDTO>(buildingDTOResult)
        } catch (e){
            throw e;
        }
    }

    public async getBuildings(): Promise<Result<Array<IBuildingDTO>>>{
        try{
            const buildings = await this.buildingRepo.findAll();
            
            const buildingsDTO: Array<IBuildingDTO> = [];

            buildings.forEach( building => {
                buildingsDTO.push(BuildingMap.toDTO(building) as IBuildingDTO);
            });

            return Result.ok<Array<IBuildingDTO>>(buildingsDTO);
        }

        catch (e){
            throw e;
        }
    }

    public async editBuilding(buildingCode: string, buildingDTO: IBuildingDTO): Promise<Result<IBuildingDTO>>{
        try{

            const buildingResult = await this.buildingRepo.findByCode(buildingCode);

            if(buildingResult === null){
                console.log("Building not found");
                return Result.fail<IBuildingDTO>("Building not found");
            }

            buildingResult.name = buildingDTO.name ?? buildingResult.name;
            buildingResult.maxLength = buildingDTO.maxLength ?? buildingResult.maxLength;
            buildingResult.maxWidth = buildingDTO.maxWidth ?? buildingResult.maxWidth;
            buildingResult.description = buildingDTO.description ?? buildingResult.description;

            // Save the changes to the database

            if(await this.buildingRepo.save(buildingResult) === null){
                console.log("Error saving the changes");
                return Result.fail<IBuildingDTO>("Error saving the changes");
            }
            else{
                console.log("sucesso");
                console.log(await this.buildingRepo.save(buildingResult));
            }

            const buildingDTOResult = BuildingMap.toDTO(buildingResult) as IBuildingDTO;
            return Result.ok<IBuildingDTO>(buildingDTOResult);
        }
            catch (e){
                throw e;
            }
    }

    public async listBuildingsWithMinAndMaxFloors(minFloors: number, maxFloors: number): Promise<Result<IBuildingDTO[]>>{
        try{
            const floors = await this.floorRepo.findAll();
            if (floors === null) {
                return Result.fail<IBuildingDTO[]>("No floors found");
            }
            const buildings = await this.buildingRepo.findAll();
            if (buildings === null) {
                return Result.fail<IBuildingDTO[]>("No buildings found");
            }
            const buildingsDTO: IBuildingDTO[] = [];
            for (let i = 0; i < buildings.length; i++) {
                let cont = 0;
                for (let j = 0; j < floors.length; j++) {
                    if (floors[j].buildingCode === buildings[i].buildingCode) {
                        cont++;
                    }
                }
                if ( minFloors <= cont && cont <= maxFloors) {
                    buildingsDTO.push(BuildingMap.toDTO(buildings[i]) as IBuildingDTO);
                }
            }
            if (buildingsDTO.length === 0) {
                return Result.fail<IBuildingDTO[]>("No buildings found");
            }
            return Result.ok<IBuildingDTO[]>(buildingsDTO);
        } catch (e){
            throw e;
        }
    }

}
