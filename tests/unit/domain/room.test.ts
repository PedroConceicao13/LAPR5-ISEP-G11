import 'reflect-metadata';
// @ts-ignore
import assert from 'assert';
import {Room} from '../../../src/domain/room';
import {UniqueEntityID} from '../../../src/core/domain/UniqueEntityID';
import {RoomCategory} from '../../../src/domain/roomCategory';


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

it ('should set room number, room category, length, width and description of room', async () => {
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
    room.getValue().roomCategory = RoomCategory.LABORATORY;
    room.getValue().length = 10;
    room.getValue().width = 20;
    room.getValue().description = "new description";
    assert(room.getValue().roomNumber === "adeus" && room.getValue().roomCategory === RoomCategory.LABORATORY && room.getValue().length === 10 && room.getValue().width === 20 && room.getValue().description === "new description");

});

it( 'should not alter room when setting room number with invalid value', async () => {

  const room = Room.create({
    roomNumber: 'ola',
    floorId: new UniqueEntityID("123123123123123"),
    roomCategory: RoomCategory.CLASSROOM,
    length: 20,
    width: 30,
    description: 'description',
  });

  room.getValue().roomNumber = "dentro da hilux vidro escurecido e eu a mirar nela, o pau torando, dentro da hiluxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx";
  assert(room.getValue().roomNumber === "ola");
});

it( 'should not alter room when setting length with invalid value', async () => {

    const room = Room.create({
      roomNumber: 'ola',
      floorId: new UniqueEntityID("123123123123123"),
      roomCategory: RoomCategory.CLASSROOM,
      length: 20,
      width: 30,
      description: 'description',
    });

    room.getValue().length = -1;
    assert(room.getValue().length === 20);
});

it( 'should not alter room when setting width with invalid value', async () => {

      const room = Room.create({
        roomNumber: 'ola',
        floorId: new UniqueEntityID("123123123123123"),
        roomCategory: RoomCategory.CLASSROOM,
        length: 20,
        width: 30,
        description: 'description',
      });

      room.getValue().width = -1;
      assert(room.getValue().width === 30);
});

it (' should return result fail when creating a room with invalid room number', async () => {
  const roomDTO = {
    roomNumber: 'olaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa',
    floorId: new UniqueEntityID("123123123123123"),
    roomCategory: RoomCategory.CLASSROOM,
    length: 20,
    width: 30,
    description: 'description',
  };

  const room = Room.create(roomDTO);
  assert(room.isFailure);

});

it (' should return result fail when creating a room with invalid length', async () => {
    const roomDTO = {
      roomNumber: 'ola',
      floorId: new UniqueEntityID("123123123123123"),
      roomCategory: RoomCategory.CLASSROOM,
      length: -1,
      width: 30,
      description: 'description',
    };

    const room = Room.create(roomDTO);
    assert(room.isFailure);

});

it (' should return result fail when creating a room with invalid width', async () => {
    const roomDTO = {
      roomNumber: 'ola',
      floorId: new UniqueEntityID("123123123123123"),
      roomCategory: RoomCategory.CLASSROOM,
      length: 20,
      width: -1,
      description: 'description',
    };

    const room = Room.create(roomDTO);
    assert(room.isFailure);

});

it ('should return a not null roomId', async () => {
    const roomDTO = {
      roomNumber: 'ola',
      floorId: new UniqueEntityID("123123123123123"),
      roomCategory: RoomCategory.CLASSROOM,
      length: 20,
      width: 30,
      description: 'description',
    };

    const room = Room.create(roomDTO);
    assert(room.getValue().roomId !== null);
});

it (' should set the floorID of a room', async () => {
    const roomDTO = {
      roomNumber: 'ola',
      floorId: new UniqueEntityID("123123123123123"),
      roomCategory: RoomCategory.CLASSROOM,
      length: 20,
      width: 30,
      description: 'description',
    };

    const room = Room.create(roomDTO);
    const newFloorID = new UniqueEntityID("123");
    room.getValue().floorId = newFloorID;
    assert(room.getValue().floorId === newFloorID);
});

it (' should not create with description over 250 characters', async () => {
  const roomDTO = {
    roomNumber: 'ola',
    floorId: new UniqueEntityID("123123123123123"),
    roomCategory: RoomCategory.CLASSROOM,
    length: 20,
    width: 30,
    description: 'aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa',
  };

  const room = Room.create(roomDTO);
  assert(room.isFailure);
});

it (' should return fail if values are null', async () => {
  const roomDTO = {
    roomNumber: null,
    floorId: null,
    roomCategory: null,
    length: null,
    width: null,
    description: null,
  };

  const room = Room.create(roomDTO);
  assert(room.isFailure);
});






});



