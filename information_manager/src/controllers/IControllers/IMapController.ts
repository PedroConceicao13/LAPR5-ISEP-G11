import {NextFunction, Request, Response} from "express";

export default interface IMapController {
  importMap(req: Request, res: Response, next: NextFunction);
}
