import { Inject, Service } from "typedi";
import IRobotTypeController from "./IControllers/IRobotTypeController";
import IRobotTypeService from "../services/IServices/IRobotTypeService";
import IRobotTypeDTO from "../dto/IRobotTypeDTO";
import { Result } from "../core/logic/Result";
import config from "../../config";
import { Request, Response, NextFunction } from "express";




@Service()
export default class RobotTypeController implements IRobotTypeController{
    constructor(
        @Inject(config.services.robotType.name) private robotTypeServiceInstance : IRobotTypeService
    ) {

    }

    public async createRobotType(req: Request, res: Response, next: NextFunction) {
        try{
            const robotTypeOrError = await this.robotTypeServiceInstance.createRobotType(req.body as IRobotTypeDTO) as Result<IRobotTypeDTO>;
            if(robotTypeOrError.isFailure){
                return res.status(400).send(robotTypeOrError.errorValue());
            }
            const robotTypeDTO = robotTypeOrError.getValue();
            return res.status(201).json(robotTypeDTO);
        } catch (e){
            throw e;
        }
    }

    public async listRobotTypes(req: Request, res: Response, next: NextFunction) {
        try{
            const robotTypesOrError = await this.robotTypeServiceInstance.listRobotTypes() as Result<Array<IRobotTypeDTO>>;
            if(robotTypesOrError.isFailure){
                return res.status(400).send(robotTypesOrError.errorValue());
            }
            const robotTypesDTO = robotTypesOrError.getValue();
            return res.status(200).json(robotTypesDTO);
        } catch (e){
            throw e;
        }
    }

}
