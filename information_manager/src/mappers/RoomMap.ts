import { Mapper } from "../core/infra/Mapper";

import { Document, Model } from "mongoose";
import { IRoomPersistence } from "../dataschema/IRoomPersistence";

import { Room } from "../domain/room/room";

import IRoomDTO from "../dto/IRoomDTO";
import { UniqueEntityID } from "../core/domain/UniqueEntityID";

export class RoomMap extends Mapper<Room> {

    public static toDTO(room: Room): IRoomDTO{
        return {
            roomNumber: room.roomNumber,
            floorId: room.floorId,
            roomCategory: room.roomCategory,
            length: room.length,
            width: room.width,
            description: room.description
        } as IRoomDTO;
    }

    public static toDomain (room: any | Model<IRoomPersistence & Document>): Room{
        const roomOrError = Room.create(
            room,
            new UniqueEntityID(room.domainId)
        );

        roomOrError.isFailure ? console.log(roomOrError.error) : '';

        return roomOrError.isSuccess ? roomOrError.getValue() : null;
    }

    public static toPersistence (room: Room): any {
        return{
            domainId: room.id.toString(),
            roomNumber: room.roomNumber,
            floorId: room.floorId,
            roomCategory: room.roomCategory,
            length: room.length,
            width: room.width,
            description: room.description
        }
    }
}
