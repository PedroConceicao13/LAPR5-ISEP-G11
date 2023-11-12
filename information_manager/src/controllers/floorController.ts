import {Request, Response, NextFunction} from 'express';
import { Inject, Service } from 'typedi';
import config from "../../config";

import IFloorController from "./IControllers/IFloorController";
import IFloorService from '../services/IServices/IFloorService';
import IFloorDTO from '../dto/IFloorDTO';

import { Result } from "../core/logic/Result";

@Service()
export default class FloorController implements IFloorController {
  constructor(
    @Inject(config.services.floor.name) private floorServiceInstance: IFloorService
  ) {
  }

  public async createFloor(req: Request, res: Response, next: NextFunction) {
    try {
      const floorOrError = await this.floorServiceInstance.createFloor(req.body as IFloorDTO) as Result<IFloorDTO>;

      if (floorOrError.isFailure) {
        return res.status(400).send(floorOrError.errorValue());
      }

      const floorDTO = floorOrError.getValue();
      return res.status(201).json(floorDTO);
    } catch (e) {
      return next(e);
    }
  };

  public async editFloor(req: Request, res: Response, next: NextFunction) {
    try {
      const floorOrError = await this.floorServiceInstance.editFloor(req.body as IFloorDTO, req.params.domainID) as Result<IFloorDTO>;
      if (floorOrError.isFailure) {
        return res.status(400).send(floorOrError.errorValue());
      }
      const floorDTO = floorOrError.getValue();
      return res.status(200).json(floorDTO);
    } catch (e) {
      return next(e);
    }
  }

  public async listFloorsOfABuilding(req: Request, res: Response, next: NextFunction) {
    try {
      const floorOrError = await this.floorServiceInstance.listFloorsOfABuilding(req.params.buildingCode) as Result<Array<IFloorDTO>>;
      if (floorOrError.isFailure) {
        return res.status(404).send(floorOrError.errorValue());
      }
      const floorDTO = floorOrError.getValue();
      return res.status(200).json(floorDTO);
    } catch (e) {
      return next(e);
    }
  }

  public async listFloors(req: Request, res: Response, next: NextFunction) {
    try {
      const floorOrError = await this.floorServiceInstance.listFloors() as Result<Array<IFloorDTO>>;
      if (floorOrError.isFailure) {
        return res.status(404).send(floorOrError.errorValue());
      }
      const floorDTO = floorOrError.getValue();
      return res.status(200).json(floorDTO);
    } catch (e) {
      return next(e);
    }
  }
}
