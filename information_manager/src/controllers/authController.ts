import { Inject, Service } from "typedi";
import config from "../../config";
import { NextFunction, Request, Response } from "express";
import IAuthController from "./IControllers/IAuthController";
import { IUserDTO } from "../dto/IUserDTO";
import IAuthService from "../services/IServices/IAuthService";
import {ISignupRequestDTO} from "../dto/ISignupRequestDTO";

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

  public async signup(req: Request, res: Response, next: NextFunction) {
    try {
      const signupRequestOrError = await this.authServiceInstance.signup(req.body as ISignupRequestDTO);

      if (signupRequestOrError.isFailure) return res.status(400).send(signupRequestOrError.errorValue());

      return res.status(201).json(signupRequestOrError.getValue());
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

  public async profile(req: Request, res: Response, next: NextFunction) {
    try {
      // @ts-ignore
      const user = await this.authServiceInstance.profile(req.auth.email);
      if (user.isFailure) return res.status(400).send(user.errorValue());

      return res.status(200).json(user.getValue());
    } catch (e) {
      return next(e);
    }
  }

  public async deleteAccount(req: Request, res: Response, next: NextFunction) {
    try {
      // @ts-ignore
      const user = await this.authServiceInstance.deleteAccount(req.auth.email, req.auth.sub);
      if (user.isFailure) return res.status(400).send(user.errorValue());

      return res.status(200).json(user.getValue());
    } catch (e) {
      return next(e);
    }
  }

  public async editData(req: Request, res: Response, next: NextFunction) {
    try {
      // @ts-ignore
      const user = await this.authServiceInstance.editData(req.auth.email, req.body);
      if (user.isFailure) return res.status(400).send(user.errorValue());

      return res.status(200).json(user.getValue());
    } catch (e) {
      return next(e);
    }
  }

  public async getSignupRequests(req: Request, res: Response, next: NextFunction) {
    try {
      const signupRequests = await this.authServiceInstance.getSignupRequests();
      if (signupRequests.isFailure) return res.status(400).send(signupRequests.errorValue());

      return res.status(200).json(signupRequests.getValue());
    } catch (e) {
      return next(e);
    }
  }

  public async evaluateSignupRequest(req: Request, res: Response, next: NextFunction) {
    try {
      const signupRequest = await this.authServiceInstance.evaluateSignupRequest(req.body.email, req.body.reason, req.body.status);
      if (signupRequest.isFailure) return res.status(400).send(signupRequest.errorValue());

      return res.status(200).json(signupRequest.getValue());
    } catch (e) {
      return next(e);
    }
  }
}
