import { Service, Inject } from 'typedi';

import config from "../../config";


import IRoomRepo from "./IRepos/IRoomRepo";
import IRoomService from './IServices/IRoomService';
import IRoomDTO from '../dto/IRoomDTO';
import { Result } from '../core/logic/Result';
import { Room } from '../domain/room';
import { RoomMap } from '../mappers/RoomMap';
import IFloorRepo from './IRepos/IFloorRepo';

@Service()
export default class RoomService implements IRoomService {
    constructor(
        @Inject(config.repos.room.name) private roomRepo : IRoomRepo,
        @Inject(config.repos.floor.name) private floorRepo : IFloorRepo
    ){}


    public async createRoom(roomDTO: IRoomDTO): Promise<Result<IRoomDTO>> {
        try{

            const floor = await this.floorRepo.findByDomainId(roomDTO.floorId.toString());

            if(floor === null){
                return Result.fail<IRoomDTO>("Floor not found");
            }

            if(roomDTO.length > floor.length || roomDTO.width > floor.width){
                console.log("Room dimensions are smaller than floor dimensions")
                return Result.fail<IRoomDTO>("Room dimensions are smaller than floor dimensions");
            }

            const roomOrError = await Room.create(roomDTO);

            if(roomOrError.isFailure){
                console.log("Room creation failed")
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

    public async getAllRooms(): Promise<Result<Array<IRoomDTO>>> {
        try{
            const rooms = await this.roomRepo.findAll();

            const roomsDTO: Array<IRoomDTO> = [];

            rooms.forEach(room => {
                roomsDTO.push(RoomMap.toDTO(room) as IRoomDTO);
            });

            return Result.ok<Array<IRoomDTO>>(roomsDTO);
        }
        catch(e){
            throw e;
        }
    }
}
