import IMapController from "./IControllers/IMapController";
import {Inject, Service} from "typedi";
import {NextFunction, Request, Response} from "express";
import config from "../../config";
import IMapService from "../services/IServices/IMapService";

@Service()
export default class MapController implements IMapController {
  constructor(
    @Inject(config.services.map.name) private mapServiceInstance: IMapService
  ) {
  }

  public async importMap(req: Request, res: Response, next: NextFunction) {
    try {
      const map = await this.mapServiceInstance.importMap(req.body);

      if (map.isFailure) {
        return res.status(400).send(map.errorValue())
      }

      return res.status(201).json(map.getValue())
    } catch (e) {
      next(e);
    }
  }
}
