import {Request, Response, NextFunction} from 'express';

export default interface ITaskRequisitionController{
  getAllTaskRequisitions(req: Request, res: Response, next: NextFunction);
  createTaskRequisition(req: Request, res: Response, next: NextFunction);
  approveTaskRequisition(req: Request, res: Response, next: NextFunction);
  refuseTaskRequisition(req: Request, res: Response, next: NextFunction);
}
