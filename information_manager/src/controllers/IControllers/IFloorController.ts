import {Request, Response, NextFunction} from 'express';

export default interface IFloorController{
    createFloor(req: Request, res: Response, next: NextFunction);
    editFloor(req: Request, res: Response, next: NextFunction);
    listFloorsOfABuilding(req: Request, res: Response, next: NextFunction);
    listFloors(req: Request, res: Response, next: NextFunction);
}
