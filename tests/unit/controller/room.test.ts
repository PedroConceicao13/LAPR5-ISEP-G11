import sinon from 'sinon';
import 'reflect-metadata';
import assert from 'assert';
import { Room } from '../../../src/domain/room';
import { UniqueEntityID } from '../../../src/core/domain/UniqueEntityID';
import { RoomCategory } from '../../../src/domain/roomCategory';
import IRoomDTO from '../../../src/dto/IRoomDTO';


describe('Room', () => {

it('should return a valid room', async () => {
    const roomDTO = {
        roomNumber: 'ola',
        floorId: new UniqueEntityID("123123123123123"),
        roomCategory: RoomCategory.CLASSROOM,
        length: 20,
        width: 30,
        description: 'description',
    };

    const room = Room.create(roomDTO);

    assert(room.isSuccess);
});

it('should return a valid room with description undefined', async () => {
    const roomDTO = {
        roomNumber: 'ola',
        floorId: new UniqueEntityID("123123123123123"),
        roomCategory: RoomCategory.CLASSROOM,
        length: 20,
        width: 30,
        description: undefined,
    };

    const room = Room.create(roomDTO);
    

});

it ('should return id of room', async () => {
    const roomDTO = {
        roomNumber: 'ola',
        floorId: new UniqueEntityID("123123123123123"),
        roomCategory: RoomCategory.CLASSROOM,
        length: 20,
        width: 30,
        description: 'description',
    };

    const room = Room.create(roomDTO);
    assert(room.getValue().id !== undefined);
});

it ('should return roomNumber of room', async () => {
    const roomDTO = {
        roomNumber: 'ola',
        floorId: new UniqueEntityID("123123123123123"),
        roomCategory: RoomCategory.CLASSROOM,
        length: 20,
        width: 30,
        description: 'description',
    };

    const room = Room.create(roomDTO);
    assert(room.getValue().roomNumber === "ola");
});

it ('should return floorID of room', async () => {
    const roomDTO = {
        roomNumber: 'ola',
        floorId: new UniqueEntityID("123123123123123"),
        roomCategory: RoomCategory.CLASSROOM,
        length: 20,
        width: 30,
        description: 'description',
    };

    const room = Room.create(roomDTO);
    assert(room.getValue().floorId === roomDTO.floorId);
});

it ('should return roomCategory of room', async () => {
    const roomDTO = {
        roomNumber: 'ola',
        floorId: new UniqueEntityID("123123123123123"),
        roomCategory: RoomCategory.CLASSROOM,
        length: 20,
        width: 30,
        description: 'description',
    };

    const room = Room.create(roomDTO);
    assert(room.getValue().roomCategory === roomDTO.roomCategory);
});

it ('should return length, width and description of room', async () => {
    const roomDTO = {
        roomNumber: 'ola',
        floorId: new UniqueEntityID("123123123123123"),
        roomCategory: RoomCategory.CLASSROOM,
        length: 20,
        width: 30,
        description: 'description',
    };

    const room = Room.create(roomDTO);
    assert(room.getValue().length === roomDTO.length && room.getValue().width === roomDTO.width && room.getValue().description === roomDTO.description);
});

it ('should set room number, floor id, room category, length, width and description of room', async () => {
    const roomDTO = {
        roomNumber: 'ola',
        floorId: new UniqueEntityID("123123123123123"),
        roomCategory: RoomCategory.CLASSROOM,
        length: 20,
        width: 30,
        description: 'description',
    };
    
    const room = Room.create(roomDTO);
    room.getValue().roomNumber = "adeus";

});

});



