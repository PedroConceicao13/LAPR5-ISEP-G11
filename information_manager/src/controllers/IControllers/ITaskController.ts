import {Request, Response, NextFunction} from 'express';

export default interface ITaskController{
  getAllTasks(req: Request, res: Response, next: NextFunction);
  getOrderedTasks(req: Request, res: Response, next: NextFunction);
  getOrderedTasksGenetic(req: Request, res: Response, next: NextFunction);
}
