import {Inject, Service} from "typedi";

import IRoomRepo from "../services/IRepos/IRoomRepo";
import {IRoomPersistence} from "../dataschema/IRoomPersistence";


import {Document, FilterQuery, Model} from "mongoose";
import {Room} from "../domain/room";
import {RoomId} from "../domain/roomId";
import {RoomMap} from "../mappers/RoomMap";

@Service()
export default class RoomRepo implements IRoomRepo {
  private models: any;

  constructor(
    @Inject('roomSchema') private roomSchema: Model<IRoomPersistence & Document>,
  ) {
  }

  private createBaseQuery(): any {
    return {
      where: {},
    }
  }

  public async exists(room: Room): Promise<boolean> {

    const idX = room.id instanceof Room ? (<RoomId>room.id).toValue() : room.id;

    const query = {domainId: idX};
    const roomDocument = await this.roomSchema.findOne(query as FilterQuery<IRoomPersistence & Document>);

    return !!roomDocument === true;
  }

  public async save(room: Room): Promise<Room> {
    const query = {domainId: room.id.toString()};

    const roomDocument = await this.roomSchema.findOne(query);

    try {
      if (roomDocument === null) {
        const rawRoom: any = RoomMap.toPersistence(room);

        const roomCreated = await this.roomSchema.create(rawRoom);

        return RoomMap.toDomain(roomCreated);
      } else {
        console.log(roomDocument.roomNumber);
        roomDocument.roomNumber = room.roomNumber;
        await roomDocument.save();

        return room;
      }
    } catch (err) {
      throw err;
    }
  }

  public async findByDomainId(roomId: RoomId | string): Promise<Room> {
    const query = {domainId: roomId};
    const roomRecord = await this.roomSchema.findOne(query as FilterQuery<IRoomPersistence & Document>);

    if (roomRecord === null) {
      return RoomMap.toDomain(roomRecord);
    } else {
      return null;
    }
  }

  // For commit identification purposes only
  public async findAll(): Promise<Array<Room>> {

    const roomRecord = await this.roomSchema.find();

    if (roomRecord === null) {
      return null;
    } else {
      return roomRecord.map((item) => RoomMap.toDomain(item));
    }
  }

  public async findByFloorId(floorId: string): Promise<Array<Room>> {
    const query = {floorId: floorId};
    const roomRecord = await this.roomSchema.find(query as FilterQuery<IRoomPersistence & Document>);

    if (roomRecord !== null) {
      return roomRecord.map((item) => RoomMap.toDomain(item));
    }

    return null;
  }
}
