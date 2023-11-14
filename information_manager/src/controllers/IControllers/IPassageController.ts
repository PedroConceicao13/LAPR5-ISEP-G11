import {Request, Response, NextFunction} from 'express';

export default interface IPassageController {
  createPassage(req: Request, res: Response, next: NextFunction);
  editPassage(req: Request, res: Response, next: NextFunction);
  listPassagesBetweenBuildings(req: Request, res: Response, next: NextFunction);
  listFloorsWithPassages(req: Request, res: Response, next: NextFunction);
  listPassages(req, res, next);
}
