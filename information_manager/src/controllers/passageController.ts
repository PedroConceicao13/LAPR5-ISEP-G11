import {NextFunction, Request, Response} from 'express';

import IPassageController from "./IControllers/IPassageController";
import {Inject, Service} from "typedi";
import IPassageService from "../services/IServices/IPassageService";
import config from "../../config";
import {Result} from "../core/logic/Result";
import IFloorDTO from "../dto/IFloorDTO";
import InputPassageDTO from "../dto/IInputPassageDTO";
import {FloorWithPassagesDTO} from "../dto/IFloorWithPassagesDTO";


@Service()
export default class PassageController implements IPassageController {
  constructor(
    @Inject(config.services.passage.name) private passageServiceInstance: IPassageService
  ) {
  }

  public async createPassage(req: Request, res: Response, next: NextFunction) {
    try {
      const passageOrError = await this.passageServiceInstance.createPassage(req.body as InputPassageDTO);

      if (passageOrError.isFailure) {
        return res.status(400).send(passageOrError.errorValue());
      }

      return res.status(201).json(passageOrError.getValue());
    } catch (e) {
      return next(e);
    }
  }

  public async editPassage(req: Request, res: Response, next: NextFunction) {
    try {
      const passageOrError = await this.passageServiceInstance.editPassage(req.params.passageId, req.body as InputPassageDTO);
      if (passageOrError.isFailure) {
        return res.status(400).send(passageOrError.errorValue());
      }

      return res.status(200).json(passageOrError.getValue());
    } catch (e) {
      return next(e);
    }
  }

  public async listPassagesBetweenBuildings(req: Request, res: Response, next: NextFunction) {
    try {
      const passagesOrError = await this.passageServiceInstance.listPassagesBetweenBuildings(req.params.buildingCodeA, req.params.buildingCodeB);

      if (passagesOrError.isFailure) {
        return res.status(404).send(passagesOrError.errorValue());
      }

      return res.status(200).json(passagesOrError.getValue());
    } catch (e) {
      return next(e);
    }
  }

  public async listFloorsWithPassages(req: Request, res: Response, next: NextFunction) {
    try {
      const floorOrError = await this.passageServiceInstance.listFloorsWithPassages(req.params.buildingCode) as Result<FloorWithPassagesDTO[]>;
      if (floorOrError.isFailure) return res.status(404).send();

      const floorDTO = floorOrError.getValue();
      return res.status(200).json(floorDTO);
    } catch (e) {
      return next(e);
    }
  }

  public async listPassages(req: Request, res: Response, next: NextFunction) {
    try {
      const passagesOrError = await this.passageServiceInstance.listAllPassages();
      if (passagesOrError.isFailure) return res.status(404);

      const passagesDTO = passagesOrError.getValue();
      return res.status(200).json(passagesDTO);
    } catch (e) {
      return next(e);
    }
  }
}
