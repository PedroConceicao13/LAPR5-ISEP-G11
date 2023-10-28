import 'reflect-metadata';

import * as sinon from 'sinon';
import { Response, Request, NextFunction } from 'express';
import { Container } from 'typedi';
import RoomService from "../../../src/services/roomService";
import IRoomRepo from "../../../src/services/IRepos/IRoomRepo";
import IFloorRepo from "../../../src/services/IRepos/IFloorRepo";
import {RoomCategory} from "../../../src/domain/roomCategory";
import {UniqueEntityID} from "../../../src/core/domain/UniqueEntityID";
import {Result} from "../../../src/core/logic/Result";


describe('room service', function () {
  const sandbox = sinon.createSandbox();

  beforeEach(function() {
    Container.reset();
    let roomSchemaInstance = require("../../src/persistence/schemas/roomSchema").default;
    Container.set("roomSchema", roomSchemaInstance);

    let roomRepoClass = require("../../src/repos/roomRepo").default;
    let roomRepoInstance = Container.get(roomRepoClass);
    Container.set("RoomRepo", roomRepoInstance);

    let floorRepoClass = require("../../src/repos/floorRepo").default;
    let floorRepoInstance = Container.get(floorRepoClass);
    Container.set("FloorRepo", floorRepoInstance);

    let room = require("../../src/domain/room").default;
    let roomInstance = Container.get(room);
    Container.set("Room", roomInstance);

    let roomMap = require("../../src/mappers/RoomMap").default;
    let roomMapInstance = Container.get(roomMap);
    Container.set("RoomMap", roomMapInstance);
  });

  afterEach(function() {
    sandbox.restore();
  });

  it(' room service test using roomRepo stub', async function () {
    const roomDTO = {
        "roomNumber": "123",
        "floorId": new UniqueEntityID("123333"),
      "roomCategory" : RoomCategory.CLASSROOM,
        "length": 10,
        "width": 10,
      "description": "test"
    }

    const floor = {
        "id": "123",
        "floorNumber": 1,
        "length": 10,
        "width": 10,
        "buildingCode": "123",
        "description": "test"
    }

    let roomRepoInstance = Container.get("RoomRepo");
    let floorRepoInstance = Container.get("FloorRepo");
    let roomInstance = Container.get("Room");
    let roomMapInstance = Container.get("RoomMap");

    // @ts-ignore
    sinon.stub(floorRepoInstance, "findByDomainId").returns( Promise.resolve(floor) );
    // @ts-ignore
    sinon.stub(roomInstance, "create").returns( Promise.resolve(roomInstance) );
    // @ts-ignore
    sinon.stub(roomRepoInstance, "save").returns( Promise.resolve(roomInstance) );
    // @ts-ignore
    sinon.stub(roomMapInstance, "toDTO").returns( Promise.resolve(roomDTO) );

    const service = new RoomService(roomRepoInstance as IRoomRepo, floorRepoInstance as IFloorRepo);

    const result = await service.createRoom(roomDTO);

    sinon.assert.match(result,Result.ok);



  });













});
