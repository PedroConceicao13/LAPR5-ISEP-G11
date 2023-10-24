import {Request, Response, NextFunction} from 'express';
import { Inject, Service } from 'typedi';
import config from "../../config";

import IFloorController from "./IControllers/IFloorController";
import IFloorService from '../services/IServices/IFloorService';
import IFloorDTO from '../dto/IFloorDTO';

import { Result } from "../core/logic/Result";
import { UniqueEntityID } from '../core/domain/UniqueEntityID';

@Service()
export default class FloorController implements IFloorController {
    constructor(
        @Inject(config.services.floor.name) private floorServiceInstance : IFloorService
    ) {}

    public async createFloor(req: Request, res: Response, next: NextFunction) {
        try {
            const floorOrError = await this.floorServiceInstance.createFloor(req.body as IFloorDTO) as Result<IFloorDTO>;

            if(floorOrError.isFailure){
                return res.status(404).send();
            }

            const floorDTO = floorOrError.getValue();
            return res.json( floorDTO ).status(201);
        } catch (e){
            return next(e);
        }
    };

    public async editFloor(req: Request, res: Response, next: NextFunction) {
        try {
            const floorOrError = await this.floorServiceInstance.editFloor(req.body as IFloorDTO, req.params.domainID) as Result<IFloorDTO>;
            if(floorOrError.isFailure){
                return res.status(404).send();
            }
            const floorDTO = floorOrError.getValue();
            return res.json( floorDTO ).status(200);
        } catch (e){
            return next(e);
        }
    }

    public async listFloorsOfABuilding(req: Request, res: Response, next: NextFunction){
        try {
            const floorOrError = await this.floorServiceInstance.listFloorsOfABuilding(req.params.buildingCode) as Result<Array<IFloorDTO>>;
            if(floorOrError.isFailure){
                return res.status(404).send();
            }
            const floorDTO = floorOrError.getValue();
            return res.json( floorDTO ).status(200);
        } catch (e){
            return next(e);
        }
    }
}
