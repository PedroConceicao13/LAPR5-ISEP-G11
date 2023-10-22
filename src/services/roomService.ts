import { Service, Inject } from 'typedi';

import config from "../../config";


import IRoomRepo from "./IRepos/IRoomRepo";
import IRoomService from './IServices/IRoomService';
import IRoomDTO from '../dto/IRoomDTO';
import { Result } from '../core/logic/Result';
import { Room } from '../domain/room';
import { RoomMap } from '../mappers/RoomMap';

@Service()
export default class RoomService implements IRoomService {
    constructor(
        @Inject(config.repos.room.name) private roomRepo : IRoomRepo
    ){}


    public async createRoom(roomDTO: IRoomDTO): Promise<Result<IRoomDTO>> {
        try{
            const roomOrError = await Room.create(roomDTO);

            if(roomOrError.isFailure){
                return Result.fail<IRoomDTO>(roomOrError.errorValue());
            }

            const roomResult = roomOrError.getValue();

            await this.roomRepo.save(roomResult);

            const roomDTOResult = RoomMap.toDTO(roomResult) as IRoomDTO;
            return Result.ok<IRoomDTO>(roomDTOResult)
        } catch (e){
            throw e;
        }
    }
}