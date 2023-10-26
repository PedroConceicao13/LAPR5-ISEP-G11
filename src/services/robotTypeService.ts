import { Service } from "typedi";
import config from "../../config";
import IRobotTypeService from "./IServices/IRobotTypeService";
import IRobotTypeRepo from "../services/IRepos/IRobotTypeRepo";
import { Inject } from "typedi";
import IRobotTypeDTO from "../dto/IRobotTypeDTO";
import { Result } from "../core/logic/Result";
import { RobotType } from "../domain/robotType";
import { RobotTypeMap } from "../mappers/RobotTypeMap";






@Service()
export default class RobotTypeService implements IRobotTypeService{
    constructor(
        @Inject(config.repos.robotType.name) private robotTypeRepoInstance : IRobotTypeRepo
    ) {}

    public async createRobotType(robotTypeDTO: IRobotTypeDTO): Promise<Result<IRobotTypeDTO>> {
        try{
            const robotTypeOrError = RobotType.create(robotTypeDTO);

            if(robotTypeOrError.isFailure){
                return Result.fail<IRobotTypeDTO>(robotTypeOrError.errorValue());
            }

            const robotTypeResult = robotTypeOrError.getValue();

            await this.robotTypeRepoInstance.save(robotTypeResult);

            const robotTypeDTOResult = RobotTypeMap.toDTO( robotTypeResult) as IRobotTypeDTO;
            return Result.ok<IRobotTypeDTO>(robotTypeDTOResult)
        } catch (e){
            throw e;
        }
    }
}