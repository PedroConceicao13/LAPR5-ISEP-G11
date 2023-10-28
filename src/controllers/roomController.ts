import { Request, Response, NextFunction } from 'express';
import { Inject, Service } from 'typedi';
import config from "../../config";

import { Result } from "../core/logic/Result";
import IRoomController from './IControllers/IRoomController';
import IRoomDTO from '../dto/IRoomDTO';
import IRoomService from '../services/IServices/IRoomService';



@Service()
export default class roomController implements IRoomController {
    constructor(
        @Inject(config.services.room.name) private roomServiceInstance : IRoomService
    ) {}

    public async createRoom(req: Request, res: Response, next: NextFunction) {
        try {

            const roomOrError = await this.roomServiceInstance.createRoom(req.body as IRoomDTO) as Result<IRoomDTO>;

            if(roomOrError.isFailure){
                return res.status(400).send(roomOrError.errorValue());
            }

            const roomDTO = roomOrError.getValue();
            return res.status(201).json(roomDTO);
        } catch (e){
            return next(e);
        }
    };

    public async getAllRooms(req: Request, res: Response, next: NextFunction) {
        try {

            const roomOrError = await this.roomServiceInstance.getAllRooms() as Result<Array<IRoomDTO>>;

            if(roomOrError.isFailure){
                return res.status(404).send(roomOrError.errorValue());
            }

            const roomDTO = roomOrError.getValue();
            return res.status(200).json( roomDTO );
        } catch (e){
            return next(e);
        }
    };

}
