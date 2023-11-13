import { instance, mock, verify, when } from "ts-mockito";
import { expect } from "chai";
import IRoomRepo from "../../../src/services/IRepos/IRoomRepo";
import IFloorRepo from "../../../src/services/IRepos/IFloorRepo";
import IRoomService from "../../../src/services/roomService";
import { UniqueEntityID } from "../../../src/core/domain/UniqueEntityID";
import { RoomCategory } from "../../../src/domain/room/roomCategory";
import { Floor } from "../../../src/domain/floor/floor";
import { Room } from "../../../src/domain/room/room";

describe("RoomService", function() {

  let RoomRepo: IRoomRepo;
  let FloorRepo: IFloorRepo;
  let RoomService: IRoomService;

  beforeEach(function() {
    RoomRepo = mock<IRoomRepo>();
    FloorRepo = mock<IFloorRepo>();
    RoomService = new IRoomService(instance(RoomRepo),instance( FloorRepo));
  });

  afterEach(function() {
  });

  it ("should create a valid room with the floor repository mocked", async function() {
    const id = new UniqueEntityID("123");
    const roomDTO= {
      roomNumber: "ola",
      floorId: id,
      roomCategory: RoomCategory.CLASSROOM,
      length: 10,
      width: 10,
      description: "sala ola"
    }
    const floor = Floor.create({
      domain_id: "123",
      floorNumber: 3,
      length: 50,
      width: 50,
      buildingCode: "EDB",
      description: "description"
    }, id).getValue();

    when(FloorRepo.findByDomainId(id.toString())).thenResolve(floor);

    const room = await RoomService.createRoom(roomDTO);

    expect(room.isSuccess).to.be.true;
    expect(room.getValue().roomNumber).to.equal(roomDTO.roomNumber);
    expect(room.getValue().floorId).to.equal(roomDTO.floorId);
    expect(room.getValue().roomCategory).to.equal(roomDTO.roomCategory);
    expect(room.getValue().length).to.equal(roomDTO.length);
    expect(room.getValue().width).to.equal(roomDTO.width);
    expect(room.getValue().description).to.equal(roomDTO.description);
    verify(FloorRepo.findByDomainId(id.toString())).once();

  });

  it ("should return result fail when the floor is not found", async function() {
    const id = new UniqueEntityID("123");
    const roomDTO= {
      roomNumber: "ola",
      floorId: id,
      roomCategory: RoomCategory.CLASSROOM,
      length: 10,
      width: 10,
      description: "sala ola"
    }
    when(FloorRepo.findByDomainId(id.toString())).thenResolve(null);

    const room = await RoomService.createRoom(roomDTO);

    expect(room.isFailure).to.be.true;
    expect(room.errorValue()).to.equal("Floor not found");
    verify(FloorRepo.findByDomainId(id.toString())).once();
  });

  it ("should return result fail when the room length is bigger than floors length", async function() {
    const id = new UniqueEntityID("123");
    const roomDTO= {
      roomNumber: "ola",
      floorId: id,
      roomCategory: RoomCategory.CLASSROOM,
      length: 100,
      width: 10,
      description: "sala ola"
    }
    const floor = Floor.create({
      domain_id: "123",
      floorNumber: 3,
      length: 50,
      width: 50,
      buildingCode: "EDB",
      description: "description"
    }, id).getValue();

    when(FloorRepo.findByDomainId(id.toString())).thenResolve(floor);

    const room = await RoomService.createRoom(roomDTO);

    expect(room.isFailure).to.be.true;
    expect(room.errorValue()).to.equal("Room dimensions are bigger than floor dimensions");
    verify(FloorRepo.findByDomainId(id.toString())).once();
  });

  it("should return result fail when the room width is bigger than floors width", async function() {
    const id = new UniqueEntityID("123");
    const roomDTO= {
      roomNumber: "ola",
      floorId: id,
      roomCategory: RoomCategory.CLASSROOM,
      length: 10,
      width: 100,
      description: "sala ola"
    }
    const floor = Floor.create({
      domain_id: "123",
      floorNumber: 3,
      length: 50,
      width: 50,
      buildingCode: "EDB",
      description: "description"
    }, id).getValue();

    when(FloorRepo.findByDomainId(id.toString())).thenResolve(floor);

    const room = await RoomService.createRoom(roomDTO);

    expect(room.isFailure).to.be.true;
    expect(room.errorValue()).to.equal("Room dimensions are bigger than floor dimensions");
    verify(FloorRepo.findByDomainId(id.toString())).once();
  });

  it ('should return result fail when the room creation fails', async function() {
    const id = new UniqueEntityID("123");
    const roomDTO= {
      roomNumber: "ola",
      floorId: id,
      roomCategory: RoomCategory.CLASSROOM,
      length: -1,
      width: 10,
      description: "sala ola"
    }
    const floor = Floor.create({
      domain_id: "123",
      floorNumber: 3,
      length: 50,
      width: 50,
      buildingCode: "EDB",
      description: "description"
    }, id).getValue();


    when(FloorRepo.findByDomainId(id.toString())).thenResolve(floor);


    const room = await RoomService.createRoom(roomDTO);

    expect(room.isFailure).to.be.true;
    expect(room.errorValue()).to.exist;
    verify(FloorRepo.findByDomainId(id.toString())).once();
  });

  it ('should return all rooms with repo mocked', async function() {


    const floor = Floor.create({
      domain_id:"123",
      floorNumber: 3,
      length: 50,
      width: 50,
      buildingCode: "EDB",
      description: "description"
    }, new UniqueEntityID("212323")).getValue();

    const floor2 = Floor.create({
      domain_id:"1232",
      floorNumber: 3,
      length: 50,
      width: 50,
      buildingCode: "EDB",
      description: "description"
    }, new UniqueEntityID("212323")).getValue();

    const room1 = Room.create({
      roomNumber: "ola",
      floorId: floor.domain_id,
      roomCategory: RoomCategory.CLASSROOM,
      length: 10,
      width: 10,
      description: "sala ola"
    }).getValue();

    const room2 = Room.create({
      roomNumber: "ola2",
      floorId: floor2.domain_id,
      roomCategory: RoomCategory.CLASSROOM,
      length: 10,
      width: 10,
      description: "sala ola"
    }).getValue();

    const rooms = [room1, room2];

    when(RoomRepo.findAll()).thenResolve(rooms);
    when(FloorRepo.findByDomainId(floor.domain_id.toString())).thenResolve(floor);
    when(FloorRepo.findByDomainId(floor2.domain_id.toString())).thenResolve(floor2);

    const result = await RoomService.getAllRooms();

    expect(result.isSuccess).to.be.true;
    expect(result.getValue().length).to.equal(2);
    expect(result.getValue()[0].roomNumber).to.equal(room1.roomNumber);
    expect(result.getValue()[1].roomNumber).to.equal(room2.roomNumber);
    verify(RoomRepo.findAll()).once();
  });



  it ('should return a result fail when list is empty', async function() {
    const rooms = [];

    when(RoomRepo.findAll()).thenResolve(rooms);

    const result = await RoomService.getAllRooms();

    expect(result.isFailure).to.be.true;
    verify(RoomRepo.findAll()).once();
  });

  it ("should return an error when find all returns an error", async function() {


    when(RoomRepo.findAll()).thenReject(new Error("Error"));

    try {
      const result = await RoomService.getAllRooms();
    } catch (error) {
      expect(error.message).to.equal("Error");
    }
  });


  it("should return a result fail when the room creation fails", async function() {
    const id = new UniqueEntityID("123");
    const roomDTO= {
      roomNumber: "ola",
      floorId: id,
      roomCategory: RoomCategory.CLASSROOM,
      length: -1,
      width: 10,
      description: "sala ola"
    }
    const floor = Floor.create({
      domain_id: "123",
      floorNumber: 3,
      length: 50,
      width: 50,
      buildingCode: "EDB",
      description: "description"
    }, id).getValue();

    when(FloorRepo.findByDomainId(id.toString())).thenReject(new Error("Error"));

    try {
      const room = await RoomService.createRoom(roomDTO);
    } catch (error) {
      expect(error.message).to.equal("Error");
    }
  });

});
