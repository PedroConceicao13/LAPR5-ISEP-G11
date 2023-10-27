import { Inject, Service } from "typedi";
import IRobotController from "./IControllers/IRobotController";
import config from "../../config";
import { NextFunction, Request, Response } from "express";
import { Result } from "../core/logic/Result";
import IRobotService from "../services/IServices/IRobotService";
import IRobotDTO from "../dto/IRobotDTO";

@Service()
export default class RobotController implements IRobotController {
  constructor(
    @Inject(config.services.robot.name) private robotServiceInstance : IRobotService
  ) {}

  public async createRobot(req: Request, res: Response, next: NextFunction) {
    try {
      const robotOrError = await this.robotServiceInstance.createRobot(req.body as IRobotDTO) as Result<IRobotDTO>;
      console.log(robotOrError);
      if(robotOrError.isFailure){
        return res.status(404).send(robotOrError.errorValue());
      }

      const robotDTO = robotOrError.getValue();
      return res.status(201).json(robotDTO);
    } catch (e){
      return next(e);
    }
  }

  public async disableRobot(req: Request, res: Response, next: NextFunction) {
    try {
      const robotOrError = await this.robotServiceInstance.disableRobot(req.params.code) as Result<IRobotDTO>;

      if(robotOrError.isFailure){
        return res.status(404).send(robotOrError.errorValue());
      }

      const robotDTO = robotOrError.getValue();
      return res.status(201).json(robotDTO);
    } catch (e){
      return next(e);
    }
  }

  public async listAllRobots(req: Request, res: Response, next: NextFunction) {
    try {
      const robotsOrError = await this.robotServiceInstance.listAllRobots();
      if (robotsOrError.isFailure){
        return res.status(400).send(robotsOrError.errorValue());
      }

      const robotDTOs = robotsOrError.getValue();
      return res.status(200).json(robotDTOs).end();
    } catch (e){
      return next(e);
    }
  }
}
