import { Request, Response, NextFunction } from 'express';
import { Inject, Service } from 'typedi';
import config from "../../config";

import { Result } from "../core/logic/Result";
import ITaskRequisitionController from "./IControllers/ITaskRequisitionController";
import ITaskRequisitionService from "../services/IServices/ITaskRequisitionService";
import ISurveillanceTaskRequisitionDTO from "../dto/ITaskRequisitionDTO";



@Service()
export default class taskRequisitionController implements ITaskRequisitionController {
  constructor(
    @Inject(config.services.taskRequisition.name) private taskRequisitionServiceInstance: ITaskRequisitionService
  ) {
  }

  public async getAllTaskRequisitions(req: Request, res: Response, next: NextFunction) {
    try {
      const taskRequisitionsOrError = await this.taskRequisitionServiceInstance.getAllTaskRequisitions() as Result<Array<any>>;

      if (taskRequisitionsOrError.isFailure) {
        console.log("Error on the Controller")
        return res.status(404).send(taskRequisitionsOrError.errorValue());
      }
      console.log("Success on the Controller")
      const taskRequisitionsDTO = taskRequisitionsOrError.getValue();
      console.log(taskRequisitionsDTO);
      return res.status(200).json(taskRequisitionsDTO);
    } catch (e) {
      return next(e);
    }
  };

  public async createTaskRequisition(req: Request, res: Response, next: NextFunction) {
    try {

      console.log(req.body);

      const taskRequisitionOrError = await this.taskRequisitionServiceInstance.createTaskRequisition(req.body as ISurveillanceTaskRequisitionDTO) as Result<any>;

      if (taskRequisitionOrError.isFailure) {
        console.log("Error on the Controller")
        return res.status(404).send(taskRequisitionOrError.errorValue());
      }
      console.log("Success on the Controller")
      const taskRequisitionDTO = taskRequisitionOrError.getValue();
      console.log(taskRequisitionDTO);
      return res.status(200).json(taskRequisitionDTO);
    } catch (e) {
      return next(e);
    }
  }

  public async approveTaskRequisition(req: Request, res: Response, next: NextFunction) {
    try {
      const taskRequisitionId = req.params.id;
      const taskRequisitionOrError = await this.taskRequisitionServiceInstance.approveTaskRequisition(taskRequisitionId) as Result<any>;

      if(taskRequisitionOrError.isFailure){
        console.log("Error on the Controller")
        return res.status(404).send(taskRequisitionOrError.errorValue());
      }
      console.log("Success on the Controller")
      const taskRequisitionDTO = taskRequisitionOrError.getValue();
      console.log(taskRequisitionDTO);
      return res.status(200).json(taskRequisitionDTO);
    } catch (e) {
      return next(e);
    }
  }

  public async refuseTaskRequisition(req: Request, res: Response, next: NextFunction) {
    try {
      const taskRequisitionId = req.params.id;
      const taskRequisitionOrError = await this.taskRequisitionServiceInstance.refuseTaskRequisition(taskRequisitionId) as Result<any>;

      if (taskRequisitionOrError.isFailure) {
        console.log("Error on the Controller")
        return res.status(404).send(taskRequisitionOrError.errorValue());
      }
      console.log("Success on the Controller")
      const taskRequisitionDTO = taskRequisitionOrError.getValue();
      console.log(taskRequisitionDTO);
      return res.status(200).json(taskRequisitionDTO);
    } catch (e) {
      return next(e);
    }
  };

}
