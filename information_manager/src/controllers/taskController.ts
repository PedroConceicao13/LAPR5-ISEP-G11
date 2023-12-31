import { Request, Response, NextFunction } from 'express';
import { Inject, Service } from 'typedi';
import config from "../../config";

import { Result } from "../core/logic/Result";
import ITaskController from "./IControllers/ITaskController";
import ITaskService from "../services/IServices/ITaskService";



@Service()
export default class taskController implements ITaskController {
  constructor(
    @Inject(config.services.task.name) private taskServiceInstance: ITaskService
  ) {
  }

  public async getAllTasks(req: Request, res: Response, next: NextFunction) {
    try {
      const tasksOrError = await this.taskServiceInstance.getAllTasks() as Result<Array<any>>;

      if (tasksOrError.isFailure) {
        console.log("Error on the Controller")
        return res.status(404).send(tasksOrError.errorValue());
      }
      console.log("Success on the Controller")
      const tasksDTO = tasksOrError.getValue();
      console.log(tasksDTO);
      return res.status(200).json(tasksDTO);
    } catch (e) {
      return next(e);
    }
  };

  public async getOrderedTasks(req: Request, res: Response, next: NextFunction) {
    try {
      const tasksOrError = await this.taskServiceInstance.getOrderedTasksAllOptions() as Result<any>;
      await this.taskServiceInstance.startTasks();
      if (tasksOrError.isFailure) {
        console.log("Error on the Controller")
        return res.status(404).send(tasksOrError.errorValue());
      }
      console.log("Success on the Controller")
      console.log(tasksOrError);
      return res.status(200).json(tasksOrError);
    } catch (e) {
      return next(e);
    }
  }
  public async getOrderedTasksGenetic(req: Request, res: Response, next: NextFunction) {
    try {
      const tasksOrError = await this.taskServiceInstance.getOrderedTasksGenetic() as Result<any>;
      await this.taskServiceInstance.startTasks();
      if (tasksOrError.isFailure) {
        console.log("Error on the Controller")
        return res.status(404).send(tasksOrError.errorValue());
      }
      console.log("Success on the Controller")
      console.log(tasksOrError);
      return res.status(200).json(tasksOrError);
    } catch (e) {
      return next(e);
    }
  }

}
