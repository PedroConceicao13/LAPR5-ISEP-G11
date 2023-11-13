// @ts-ignore
import chai, { expect } from "chai";
import { Request, Response } from "express";
// @ts-ignore
import sinon from "sinon";
// @ts-ignore
import sinonChai from "sinon-chai";
import IRoomService from "../../src/services/IServices/IRoomService";
import RoomController from "../../src/controllers/roomController";
import IRoomRepo from "../../src/services/IRepos/IRoomRepo";
import IFloorRepo from "../../src/services/IRepos/IFloorRepo";
import RoomService from "../../src/services/roomService";
import { UniqueEntityID } from "../../src/core/domain/UniqueEntityID";
import { RoomCategory } from "../../src/domain/room/roomCategory";
import { Room } from "../../src/domain/room/room";
import { Result } from "../../src/core/logic/Result";
import IRoomDTO from "../../src/dto/IRoomDTO";
import { Floor } from "../../src/domain/floor/floor";
import RoomRepo from "../../src/repos/roomRepo";
import FloorRepo from "../../src/repos/floorRepo";
import { toString } from "lodash";


chai.use(sinonChai);

describe("Room Integration", function() {

  let roomService: IRoomService;
  let roomController: RoomController;
  let roomRepo: IRoomRepo;
  let floorRepo: IFloorRepo;

  beforeEach(function() {
    roomRepo = sinon.createStubInstance(RoomRepo);
    floorRepo = sinon.createStubInstance(FloorRepo);
    roomService = new RoomService(roomRepo as any, floorRepo as any);
    roomController = new RoomController(roomService);
  });


  it("should create a valid room using repo stub results", async function() {

    const id = new UniqueEntityID("212323");

    let requestBody = {
      "roomNumber": "2373443",
      "floorId": id,
      "roomCategory": RoomCategory.CLASSROOM,
      "length": 50,
      "width": 50,
      "code": "description"
    };

    let req: Partial<Request> = {
      body: requestBody
    };

    let res: Partial<Response> = {
      json: sinon.stub(),
      status: sinon.stub().returnsThis(),
      send: sinon.stub()
    };


    const floor = Floor.create({
      domain_id:"123",
      floorNumber: 3,
      length: 50,
      width: 50,
      buildingCode: "EDB",
      description: "description"
    }, id).getValue();

    (floorRepo.findByDomainId as sinon.SinonStub).withArgs(id.toString()).resolves(Promise.resolve(floor));

    await roomController.createRoom(req as Request, res as Response, () => {
    });

    sinon.assert.calledOnce(res.status as sinon.SinonStub);
    sinon.assert.calledWith(res.status as sinon.SinonStub, 201);

  });

  it("should not create a valid room using repo stub results missing an argument", async function() {

    const id = new UniqueEntityID("212323");

    let requestBody = {
      "roomNumber": "2373443",
      "floorId": id,
      "length": 50,
      "width": 50,
      "code": "description"
    };

    let req: Partial<Request> = {
      body: requestBody
    };

    let res: Partial<Response> = {
      json: sinon.stub(),
      status: sinon.stub().returnsThis(),
      send: sinon.stub()
    };


    const floor = Floor.create({
      domain_id:"123",
      floorNumber: 3,
      length: 50,
      width: 50,
      buildingCode: "EDB",
      description: "description"
    }, id).getValue();

    (floorRepo.findByDomainId as sinon.SinonStub).withArgs(id.toString()).resolves(Promise.resolve(floor));

    await roomController.createRoom(req as Request, res as Response, () => {
    });

    sinon.assert.calledOnce(res.status as sinon.SinonStub);
    sinon.assert.calledWith(res.status as sinon.SinonStub, 400);

  });

  it("should not create a valid room using repo stub results with a floor that does not exist", async function() {

    const id = new UniqueEntityID("212323");

    let requestBody = {
      "roomNumber": "2373443",
      "floorId": id,
      "roomCategory": RoomCategory.CLASSROOM,
      "length": 50,
      "width": 50,
      "code": "description"
    };

    let req: Partial<Request> = {
      body: requestBody
    };

    let res: Partial<Response> = {
      json: sinon.stub(),
      status: sinon.stub().returnsThis(),
      send: sinon.stub()
    };

    (floorRepo.findByDomainId as sinon.SinonStub).withArgs(id.toString()).resolves(Promise.resolve(null));

    await roomController.createRoom(req as Request, res as Response, () => {
    });

    sinon.assert.calledOnce(res.status as sinon.SinonStub);
    sinon.assert.calledWith(res.status as sinon.SinonStub, 400);

  });

  it("should not create a valid room using repo stub results with a room that is too big for the floor", async function() {

    const id = new UniqueEntityID("212323");

    let requestBody = {
      "roomNumber": "2373443",
      "floorId": id,
      "roomCategory": RoomCategory.CLASSROOM,
      "length": 60,
      "width": 60,
      "code": "description"
    };

    let req: Partial<Request> = {
      body: requestBody
    };

    let res: Partial<Response> = {
      json: sinon.stub(),
      status: sinon.stub().returnsThis(),
      send: sinon.stub()
    };

    const floor = Floor.create({
      domain_id:"123",
      floorNumber: 3,
      length: 50,
      width: 50,
      buildingCode: "EDB",
      description: "description"
    }, id).getValue();

    (floorRepo.findByDomainId as sinon.SinonStub).withArgs(id.toString()).resolves(Promise.resolve(floor));

    await roomController.createRoom(req as Request, res as Response, () => {
    });

    sinon.assert.calledOnce(res.status as sinon.SinonStub);
    sinon.assert.calledWith(res.status as sinon.SinonStub, 400);
  });


  it("should get all rooms using repo stub results", async function() {

    let req: Partial<Request> = {};

    let res: Partial<Response> = {
      json: sinon.stub(),
      status: sinon.stub().returnsThis(),
      send: sinon.stub()
    };

    const floor = Floor.create({
      domain_id:"123",
      floorNumber: 3,
      length: 50,
      width: 50,
      buildingCode: "EDB",
      description: "description"
    }, new UniqueEntityID("212323")).getValue();

    const room = Room.create({
      roomNumber: "2373443",
      floorId: floor.domain_id,
      roomCategory: RoomCategory.CLASSROOM,
      length: 50,
      width: 50,
      description: "description"
    }).getValue();

    (roomRepo.findAll as sinon.SinonStub).resolves(Promise.resolve([room]));
    (floorRepo.findByDomainId as sinon.SinonStub).resolves(Promise.resolve(floor));

    await roomController.getAllRooms(req as Request, res as Response, () => {
    });

    sinon.assert.calledOnce(res.status as sinon.SinonStub);
    sinon.assert.calledWith(res.status as sinon.SinonStub, 200);

  });

  it("should not get all rooms using repo stub results", async function() {

    let req: Partial<Request> = {};

    let res: Partial<Response> = {
      json: sinon.stub(),
      status: sinon.stub().returnsThis(),
      send: sinon.stub()
    };

    (roomRepo.findAll as sinon.SinonStub).resolves(Promise.resolve([]));

    await roomController.getAllRooms(req as Request, res as Response, () => {
    });

    sinon.assert.calledOnce(res.status as sinon.SinonStub);
    sinon.assert.calledWith(res.status as sinon.SinonStub, 404);

  });

  it("should throw an error when thrown by the service", async function() {

    let req: Partial<Request> = {};

    let res: Partial<Response> = {
      json: sinon.stub(),
      status: sinon.stub().returnsThis(),
      send: sinon.stub()
    };

    (roomRepo.findAll as sinon.SinonStub).resolves(Error("error"));

    try {
      const roomOrError = await roomService.getAllRooms() as Result<Array<IRoomDTO>>;
    } catch (e) {
      expect(e).to.be.instanceof(Error);
    }

  });

});
