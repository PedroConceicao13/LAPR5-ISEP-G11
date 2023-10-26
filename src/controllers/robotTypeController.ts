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
                return res.status(404).send(robotTypeOrError.errorValue());
            }
            const robotTypeDTO = robotTypeOrError.getValue();
            return res.status(201).json(robotTypeDTO);
        } catch (e){
            return next(e);
        }
    }

}