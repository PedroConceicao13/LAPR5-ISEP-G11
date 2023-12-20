import {Request, Response, NextFunction} from 'express';

export default interface ITaskRequisitionController{
  getAllTaskRequisitions(req: Request, res: Response, next: NextFunction);
}
