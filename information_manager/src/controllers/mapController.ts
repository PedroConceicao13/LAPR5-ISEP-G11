import { Request, Response, NextFunction } from "express";
import { Inject, Service } from "typedi";
import config from "../../config";

import IMapController from "./IControllers/IMapController";
import IMapService from "../services/IServices/IMapService";
import IMapDTO from "../dto/IMapDTO";

import { Result } from "../core/logic/Result";

@Service()
export default class FloorMapController implements IMapController {

  constructor(@Inject(config.services.map.name) private floorMapService: IMapService) {
  }

  public async createFloorMap(req: Request, res: Response, next: NextFunction) {
    try {
      const floorCode = req.body.floorId;
      // @ts-ignore
      const file = req.file;
      const floorMapOrError = await this.floorMapService.createFloorMap(floorCode, file) as Result<IMapDTO>;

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

  public async getPaths(req: Request, res: Response, next: NextFunction) {
    try {
      const roomNumberA = req.params.roomNumberA;
      const roomNumberB = req.params.roomNumberB;

      const floorMapOrError = await this.floorMapService.getPaths(roomNumberA, roomNumberB) as Result<String>;
      if (floorMapOrError.isFailure) {
        return res.status(400).send(floorMapOrError.errorValue());
      } else {
        return res.status(200).send(floorMapOrError);
      }

    } catch (e) {
      return next(e);
    }
  }

}
