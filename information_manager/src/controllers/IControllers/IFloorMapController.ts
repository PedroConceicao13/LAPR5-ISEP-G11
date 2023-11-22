import { NextFunction, Request, Response } from "express";

export default interface IFloorMapController {
  createFloorMap(req: Request, res: Response, next: NextFunction);
  getFloorMap(req: Request, res: Response, next: NextFunction);
  getAllFloorMaps(req: Request, res: Response, next: NextFunction);
}
