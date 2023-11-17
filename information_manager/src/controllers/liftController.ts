import {Request, Response, NextFunction} from 'express';
import { Inject, Service } from 'typedi';
import config from "../../config";

import ILiftController from "./IControllers/ILiftController";
import ILiftService from '../services/IServices/ILiftService';
import ILiftDTO from '../dto/ILiftDTO';

import { Result } from "../core/logic/Result";

@Service()
export default class LiftController implements ILiftController {
    constructor(
        @Inject(config.services.lift.name) private liftServiceInstance : ILiftService
    ) {}

    public async createLift(req: Request, res: Response, next: NextFunction) {
        try {
            const liftOrError = await this.liftServiceInstance.createLift(req.body as ILiftDTO) as Result<ILiftDTO>;

            if(liftOrError.isFailure){
                return res.status(400).send();
            }

            const liftDTO = liftOrError.getValue();
            return res.status(201).json( liftDTO );
        } catch (e){
            return next(e);
        }
    }

    public async editLift(req: Request, res: Response, next: NextFunction) {
        try {
            const liftOrError = await this.liftServiceInstance.editLift(req.body as ILiftDTO, req.params.domainID) as Result<ILiftDTO>;
            if(liftOrError.isFailure){
                return res.status(400).send();
            }
            const liftDTO = liftOrError.getValue();
            return res.status(200).json( liftDTO );
        } catch (e){
            return next(e);
        }
    }

    public async listLiftsOfABuilding(req: Request, res: Response, next: NextFunction){
        try {
            const liftOrError = await this.liftServiceInstance.listLiftsOfABuilding(req.params.buildingCode) as Result<Array<ILiftDTO>>;
            if(liftOrError.isFailure){
                return res.status(404).send();
            }
            const liftDTO = liftOrError.getValue();
            return res.status(200).json( liftDTO );
        } catch (e){
            return next(e);
        }
    }

    public async listLifts(req: Request, res: Response, next: NextFunction){
        try {
            const liftOrError = await this.liftServiceInstance.listLifts() as Result<Array<ILiftDTO>>;
            if(liftOrError.isFailure){
                return res.status(404).send();
            }
            const liftDTO = liftOrError.getValue();
            return res.status(200).json( liftDTO );
        } catch (e){
            return next(e);
        }
    }

    public async listLiftFloors(req: Request, res: Response, next: NextFunction){
        try {
            const liftOrError = await this.liftServiceInstance.listLiftFloors(req.params.domainID) as Result<string[]>;
            if(liftOrError.isFailure){
                return res.status(404).send();
            }
            const liftDTO = liftOrError.getValue();
            return res.status(200).json( liftDTO );
        } catch (e){
            return next(e);
        }
    }
}
