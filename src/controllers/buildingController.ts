import { Request, Response, NextFunction } from 'express';
import { Inject, Service } from 'typedi';
import config from "../../config";

import IBuildingController from "./IControllers/IBuildingController";
import IBuildingService from '../services/IServices/IBuildingService';
import IBuildingDTO from '../dto/IBuildingDTO';
import IFloorService from '../services/IServices/IFloorService';

import { Result } from "../core/logic/Result";

@Service()
export default class BuildingController implements IBuildingController {
    constructor(
        @Inject(config.services.building.name) private buildingServiceInstance : IBuildingService
    ) {}

    public async createBuilding(req: Request, res: Response, next: NextFunction) {
        try {
            const buildingOrError = await this.buildingServiceInstance.createBuilding(req.body as IBuildingDTO) as Result<IBuildingDTO>;

            if(buildingOrError.isFailure){
                return res.status(404).send(buildingOrError.errorValue());
            }

            const buildingDTO = buildingOrError.getValue();
            return res.status(201).json(buildingDTO);
        } catch (e){
            return next(e);
        }
    };

    // For commit identification purposes only
    public async getBuildings(req: Request, res: Response, next: NextFunction){
        try{
            const buildingOrError = await this.buildingServiceInstance.getBuildings() as Result<Array<IBuildingDTO>>;

            if(buildingOrError.isFailure){
                return res.status(404).send(buildingOrError.errorValue());
            }

            const buildingDTO = buildingOrError.getValue();
            return res.status(200).json(buildingDTO);
        } catch (e){
            return next(e);
        }
    }

    public async editBuilding(req: Request, res: Response, next: NextFunction){
        try{
            const buildingOrError = await this.buildingServiceInstance.editBuilding(req.params.buildingCode, req.body as IBuildingDTO) as Result<IBuildingDTO>;
            console.log(buildingOrError);
            if(buildingOrError.isFailure){
                return res.status(404).send(buildingOrError.errorValue());
            }

            const buildingDTO = buildingOrError.getValue();
            return res.status(200).json(buildingDTO);
        } catch(e){
            return next(e);
        }
    }

    public async listBuildingsWithMinAndMaxFloors(req: Request, res: Response, next: NextFunction){
        try{
            const buildingOrError = await this.buildingServiceInstance.listBuildingsWithMinAndMaxFloors(parseInt(req.params.min),parseInt(req.params.max)) as Result<IBuildingDTO[]>;

            if(buildingOrError.isFailure){
                return res.status(404).send(buildingOrError.errorValue());
            }

            const buildingDTO = buildingOrError.getValue();
            return res.status(200).json(buildingDTO);
        } catch(e){
            return next(e);
        }
    }
}
