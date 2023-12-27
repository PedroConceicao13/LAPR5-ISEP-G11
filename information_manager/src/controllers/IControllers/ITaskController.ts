import {Request, Response, NextFunction} from 'express';

export default interface ITaskController{
  getAllTasks(req: Request, res: Response, next: NextFunction);
}
