import { NextFunction, Request, Response } from "express";
import { Inject, Service } from "typedi";
import config from "../../config";

import IFloorMapService from "../services/IServices/IFloorMapService";

import { Result } from "../core/logic/Result";
import IFloorMapController from "./IControllers/IFloorMapController";
import { FloorMapDTO } from "../dto/IFloorMapDTO";

@Service()
export default class FloorMapController implements IFloorMapController {

  constructor(
    @Inject(config.services.map.name) private floorMapService: IFloorMapService
  ) {
  }

  public async createFloorMap(req: Request, res: Response, next: NextFunction) {
    try {
      const floorCode = req.body.floorId;
      // @ts-ignore
      const file = req.file;
      const floorMapOrError = await this.floorMapService.createFloorMap(floorCode, file) as Result<FloorMapDTO>;

      if (floorMapOrError.isFailure) {
        return res.status(400).send(floorMapOrError.errorValue());
      } else {
        const floorMapDTO = floorMapOrError.getValue();
        return res.status(201).json(floorMapDTO);
      }

    } catch (e) {
      return next(e);
    }


  };

  public async getFloorMap(req: Request, res: Response, next: NextFunction) {
    try {
      const floorCode = req.params.floorId;
      // @ts-ignore

      const floorMapOrError = await this.floorMapService.getFloorMap(floorCode) as Result<String>;

      if (floorMapOrError.isFailure) {
        return res.status(400).send(floorMapOrError.errorValue());
      } else {
        const floorMapDTO = floorMapOrError.getValue();
        return res.status(201).json(floorMapDTO);
      }

    } catch (e) {
      return next(e);
    }
  }

  public async getAllFloorMaps(req: Request, res: Response, next: NextFunction) {
    try {
      const floorMapOrError = await this.floorMapService.getAllFloorMaps() as Result<String>;

      if (floorMapOrError.isFailure) {
        return res.status(400).send(floorMapOrError.errorValue());
      } else {
        const floorMapDTO = floorMapOrError.getValue();
        return res.status(201).json(floorMapDTO);
      }

    } catch (e) {
      return next(e);
    }
  }

}
