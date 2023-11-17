import {Request, Response, NextFunction} from 'express';

export default interface ILiftController{
    createLift(req: Request, res: Response, next: NextFunction);
    editLift(req: Request, res: Response, next: NextFunction);
    listLiftsOfABuilding(req: Request, res: Response, next: NextFunction);
    listLifts(req: Request, res: Response, next: NextFunction);
    listLiftFloors(req: Request, res: Response, next: NextFunction);
}
