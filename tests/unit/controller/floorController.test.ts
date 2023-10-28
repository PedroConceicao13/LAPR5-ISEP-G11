import IBuildingRepo from "../../../src/services/IRepos/IBuildingRepo";
import IFloorRepo from "../../../src/services/IRepos/IFloorRepo";
import IFloorService from "../../../src/services/IServices/IFloorService";
import { instance, mock, when } from "ts-mockito";
import FloorService from "../../../src/services/floorService";

import { expect } from "chai";
import { NextFunction, Request, Response } from "express";
import sinon from "sinon";
import FloorController from "../../../src/controllers/floorController";
import { Floor } from "../../../src/domain/floor";
import sinonChai from "sinon-chai";
import chai from "chai";

chai.use(sinonChai);

describe("FloorService", function() {

  let BuildingRepo: IBuildingRepo;
  let FloorRepo: IFloorRepo;
  let floorService: IFloorService;
  let floorController: FloorController;

  beforeEach(function() {
    BuildingRepo = mock<IBuildingRepo>();
    FloorRepo = mock<IFloorRepo>();
    floorService = mock<FloorService>();
    floorController = new FloorController(instance(floorService));
  });

  afterEach(function() {
    BuildingRepo = null;
    FloorRepo = null;
    floorService = null;
    floorController = null;
  });

  it("should create a valid floor using floorService stub results", async function() {

    // Arrange
    let requestBody = {
      "floorNumber": 1,
      "length": 50,
      "width": 50,
      "buildingCode": "EDB",
      "description": "description"
    };

    let req: Partial<Request> = {
      body: requestBody
    };

    let res: Partial<Response> = {
      json: sinon.spy(),
      status: sinon.stub().returnsThis(),
      send: sinon.spy()
    }

    let next: Partial<NextFunction> = (err?: any): void => {};

    const floorDTO = {
      floorNumber: 1,
      length: 50,
      width: 50,
      buildingCode: "EDB",
      description: "description"
    };

    const floor = Floor.create(floorDTO);

    when(floorService.createFloor(floorDTO)).thenReturn(Promise.resolve(floor));

    // Act
    await floorController.createFloor(req as Request, res as Response, next as NextFunction);

    // Assert
    expect(res.status(201));

  });



});
