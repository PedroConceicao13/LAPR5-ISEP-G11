import { NextFunction, Request, Response } from "express";

export default interface IAuthController {
  register(req: Request, res: Response, next: NextFunction);
  getRoles(req: Request, res: Response, next: NextFunction);
  signup(req: Request, res: Response, next: NextFunction);
  login(req: Request, res: Response, next: NextFunction);
}
