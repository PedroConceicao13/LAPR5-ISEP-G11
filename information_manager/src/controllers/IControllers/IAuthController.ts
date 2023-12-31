import { NextFunction, Request, Response } from "express";

export default interface IAuthController {
  register(req: Request, res: Response, next: NextFunction);
  getRoles(req: Request, res: Response, next: NextFunction);
  signup(req: Request, res: Response, next: NextFunction);
  profile(req: Request, res: Response, next: NextFunction);
  deleteAccount(req: Request, res: Response, next: NextFunction);
  editData(req: Request, res: Response, next: NextFunction);
  getSignupRequests(req: Request, res: Response, next: NextFunction);
  evaluateSignupRequest(req: Request, res: Response, next: NextFunction);
}
