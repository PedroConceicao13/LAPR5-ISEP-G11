import { Request, Response } from "express";
import IFloorService from "../../../src/services/IServices/IFloorService";
import FloorController from "../../../src/controllers/floorController";
import sinon from "sinon";
import FloorService from "../../../src/services/floorService";
import { Result } from "../../../src/core/logic/Result";
import IFloorDTO from "../../../src/dto/IFloorDTO";

describe("FloorService", function() {

  let floorService: FloorService;
  let floorController: FloorController;

  beforeEach(function() {
    floorService = sinon.createStubInstance(FloorService);
    floorController = new FloorController(floorService as any);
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
      json: sinon.stub(),
      status: sinon.stub().returnsThis(),
      send: sinon.stub()
    }

    const floorDTO = {
      floorNumber: 1,
      length: 50,
      width: 50,
      buildingCode: "EDB",
      description: "description"
    };

    (floorService.createFloor as sinon.SinonStub).resolves(Result.ok<IFloorDTO>(floorDTO));

    // Act
    await floorController.createFloor(req as Request, res as Response, () => {});

    // Assert
    sinon.assert.calledOnce(res.status as sinon.SinonStub);
    sinon.assert.calledWith(res.status as sinon.SinonStub, 201);
  });

  it("should return a 404 status code when creating a floor with invalid data", async function() {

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
      json: sinon.stub(),
      status: sinon.stub().returnsThis(),
      send: sinon.stub()
    }

    const floorDTO = {
      floorNumber: 1,
      length: 50,
      width: 50,
      buildingCode: "EDB",
      description: "description"
    };

    (floorService.createFloor as sinon.SinonStub).resolves(Result.fail<IFloorDTO>("Floor not found"));

    // Act
    await floorController.createFloor(req as Request, res as Response, () => {});

    // Assert
    sinon.assert.calledOnce(res.status as sinon.SinonStub);
    sinon.assert.calledWith(res.status as sinon.SinonStub, 404);
  });



});
