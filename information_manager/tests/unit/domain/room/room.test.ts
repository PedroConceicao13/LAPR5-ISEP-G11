import "reflect-metadata";
// @ts-ignore
import assert from "assert";
import { Room } from "../../../../src/domain/room/room";
import { UniqueEntityID } from "../../../../src/core/domain/UniqueEntityID";
import { RoomCategory } from "../../../../src/domain/room/roomCategory";


describe("Room", () => {

  it("should return a valid room", async () => {
    const roomDTO = {
      roomNumber: "ola",
      floorId: new UniqueEntityID("123123123123123"),
      roomCategory: RoomCategory.CLASSROOM,
      length: 20,
      width: 30,
      description: "description"
    };

    const room = Room.create(roomDTO);

    assert(room.isSuccess);
  });

  it("should return a valid room with description undefined", async () => {
    const roomDTO = {
      roomNumber: "ola",
      floorId: new UniqueEntityID("123123123123123"),
      roomCategory: RoomCategory.CLASSROOM,
      length: 20,
      width: 30,
      description: undefined
    };

    Room.create(roomDTO);


  });

  it("should return id of room", async () => {
    const roomDTO = {
      roomNumber: "ola",
      floorId: new UniqueEntityID("123123123123123"),
      roomCategory: RoomCategory.CLASSROOM,
      length: 20,
      width: 30,
      description: "description"
    };

    const room = Room.create(roomDTO);
    assert(room.getValue().id !== undefined);
  });

  it("should return roomNumber of room", async () => {
    const roomDTO = {
      roomNumber: "ola",
      floorId: new UniqueEntityID("123123123123123"),
      roomCategory: RoomCategory.CLASSROOM,
      length: 20,
      width: 30,
      description: "description"
    };

    const room = Room.create(roomDTO);
    assert(room.getValue().roomNumber === "ola");
  });

  it("should return floorID of room", async () => {
    const roomDTO = {
      roomNumber: "ola",
      floorId: new UniqueEntityID("123123123123123"),
      roomCategory: RoomCategory.CLASSROOM,
      length: 20,
      width: 30,
      description: "description"
    };

    const room = Room.create(roomDTO);
    assert(room.getValue().floorId === roomDTO.floorId);
  });

  it("should return roomCategory of room", async () => {
    const roomDTO = {
      roomNumber: "ola",
      floorId: new UniqueEntityID("123123123123123"),
      roomCategory: RoomCategory.CLASSROOM,
      length: 20,
      width: 30,
      description: "description"
    };

    const room = Room.create(roomDTO);
    assert(room.getValue().roomCategory === roomDTO.roomCategory);
  });

  it("should return length, width and description of room", async () => {
    const roomDTO = {
      roomNumber: "ola",
      floorId: new UniqueEntityID("123123123123123"),
      roomCategory: RoomCategory.CLASSROOM,
      length: 20,
      width: 30,
      description: "description"
    };

    const room = Room.create(roomDTO);
    assert(room.getValue().length === roomDTO.length && room.getValue().width === roomDTO.width && room.getValue().description === roomDTO.description);
  });

  it("should return result fail when creating a room with invalid room number", async () => {
    const roomDTO = {
      roomNumber: "a".repeat(51),
      floorId: new UniqueEntityID("123123123123123"),
      roomCategory: RoomCategory.CLASSROOM,
      length: 20,
      width: 30,
      description: "description"
    };

    const room = Room.create(roomDTO);
    assert(room.isFailure);
  });

  it("should return result fail when creating a room with invalid length", async () => {
    const roomDTO = {
      roomNumber: "ola",
      floorId: new UniqueEntityID("123123123123123"),
      roomCategory: RoomCategory.CLASSROOM,
      length: -1,
      width: 30,
      description: "description"
    };

    const room = Room.create(roomDTO);
    assert(room.isFailure);
  });

  it("should return result fail when creating a room with invalid width", async () => {
    const roomDTO = {
      roomNumber: "ola",
      floorId: new UniqueEntityID("123123123123123"),
      roomCategory: RoomCategory.CLASSROOM,
      length: 20,
      width: -1,
      description: "description"
    };

    const room = Room.create(roomDTO);
    assert(room.isFailure);
  });

  it("should not create with description over 250 characters", async () => {
    const roomDTO = {
      roomNumber: "ola",
      floorId: new UniqueEntityID("123123123123123"),
      roomCategory: RoomCategory.CLASSROOM,
      length: 20,
      width: 30,
      description: "a".repeat(251)
    };

    const room = Room.create(roomDTO);
    assert(room.isFailure);
  });

  it("should return fail if values are null", async () => {
    const roomDTO = {
      roomNumber: null,
      floorId: null,
      roomCategory: null,
      length: null,
      width: null,
      description: null
    };

    const room = Room.create(roomDTO);
    assert(room.isFailure);
  });
});



