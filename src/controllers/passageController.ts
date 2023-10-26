import {NextFunction, Request, Response} from 'express';

import IPassageController from "./IControllers/IPassageController";
import {Inject, Service} from "typedi";
import IPassageService from "../services/IServices/IPassageService";
import config from "../../config";
import PassageDTO from "../dto/IPassageDTO";
import {Result} from "../core/logic/Result";
import IFloorDTO from "../dto/IFloorDTO";


@Service()
export default class PassageController implements IPassageController {
  constructor(
    @Inject(config.services.passage.name) private passageServiceInstance: IPassageService
  ) {
  }

  public async createPassage(req: Request, res: Response, next: NextFunction) {
    try {
      const passageOrError = await this.passageServiceInstance.createPassage(req.body as PassageDTO) as Result<PassageDTO>;

      if (passageOrError.isFailure) {
        return res.status(400).send(passageOrError.errorValue());
      }

      return res.json(passageOrError.getValue()).status(201);
    } catch (e) {
      return next(e);
    }
  }

  public async editPassage(req: Request, res: Response, next: NextFunction) {
    try {
      const passageOrError = await this.passageServiceInstance.editPassage(req.params.passageId, req.body as PassageDTO) as Result<PassageDTO>;
      if (passageOrError.isFailure) {
        return res.status(400).send(passageOrError.errorValue());
      }

      return res.json(passageOrError.getValue()).status(200);
    } catch (e) {
      return next(e);
    }
  }

  public async listPassagesBetweenBuildings(req: Request, res: Response, next: NextFunction) {
    try {
      const passagesOrError = await this.passageServiceInstance.listPassagesBetweenBuildings(req.params.buildingCodeA, req.params.buildingCodeB) as Result<PassageDTO[]>;

      if (passagesOrError.isFailure) {
        const error = passagesOrError.errorValue();
        let status = 400;

        if (error.toString().toLowerCase().indexOf('not found') > -1) status = 404;
        return res.status(status).send(passagesOrError.errorValue());
      }

      return res.json(passagesOrError.getValue()).status(200);
    } catch (e) {
      return next(e);
    }
  }

  public async listFloorsWithPassages(req: Request, res: Response, next: NextFunction) {
    try {
      const floorOrError = await this.passageServiceInstance.listFloorsWithPassages(req.params.buildingCode) as Result<IFloorDTO[]>;
      if (floorOrError.isFailure) {
        return res.status(404).send();
      }
      const floorDTO = floorOrError.getValue();
      return res.status(200).json(floorDTO);
    } catch (e) {
      return next(e);
    }
  }
}
