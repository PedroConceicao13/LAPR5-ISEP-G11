import { Inject, Service } from "typedi";
import config from "../../config";
import { NextFunction, Request, Response } from "express";
import IAuthController from "./IControllers/IAuthController";
import { IUserDTO } from "../dto/IUserDTO";
import IAuthService from "../services/IServices/IAuthService";

@Service()
export default class AuthController implements IAuthController {
  constructor(
    @Inject(config.services.auth.name) private authServiceInstance: IAuthService
  ){}

  public async register(req: Request, res: Response, next: NextFunction) {
    try {
      const userOrError = await this.authServiceInstance.register(req.body as IUserDTO);

      if (userOrError.isFailure) return res.status(400).send(userOrError.errorValue());

      return res.status(201).json(userOrError.getValue());
    } catch (e) {
      return next(e);
    }
  }

  public getRoles(req: Request, res: Response, next: NextFunction) {
    try {
      const roles = this.authServiceInstance.getRoles();
      return res.status(200).json(roles);
    } catch (e) {
      return next(e);
    }
  }
}
