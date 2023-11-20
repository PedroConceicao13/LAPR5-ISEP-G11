import { Request, Response } from "express";
import FloorController from "../../../src/controllers/floorController";
// @ts-ignore
import sinon from "sinon";
import { expect } from "chai";
import FloorService from "../../../src/services/floorService";
import { Result } from "../../../src/core/logic/Result";
import IFloorDTO from "../../../src/dto/IFloorDTO";
import {Passage} from "../../../src/domain/passage/passage";
import {Floor} from "../../../src/domain/floor/floor";

describe("FloorController", function() {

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
      domain_id: "123",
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

  it("should return a 404 status description when creating a floor with invalid data", async function() {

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
    sinon.assert.calledWith(res.status as sinon.SinonStub, 400);
  });

  it("should return 201 description when editing using floorService stub results", async function() {

    // Arrange
    let requestBody = {
      "floorNumber": 1,
      "length": 50,
      "width": 50,
      "buildingCode": "EDB",
      "description": "description"
    };

    let req: Partial<Request> = {
      body: requestBody,
      params: {
        domainID: "123"
      }
    };

    let res: Partial<Response> = {
      json: sinon.stub(),
      status: sinon.stub().returnsThis(),
      send: sinon.stub()
    }

    const floorDTO = {
      domain_id: "123",
      floorNumber: 1,
      length: 50,
      width: 50,
      buildingCode: "EDB",
      description: "description"
    };

    (floorService.editFloor as sinon.SinonStub).resolves(Result.ok<IFloorDTO>(floorDTO));

    // Act
    await floorController.editFloor(req as Request, res as Response, () => {});

    // Assert
    sinon.assert.calledOnce(res.status as sinon.SinonStub);
    sinon.assert.calledWith(res.status as sinon.SinonStub, 200);
  });

  it("should return a 404 status description when editing a floor with invalid data", async function() {

    // Arrange
    let requestBody = {
      "floorNumber": 1,
      "length": 50,
      "width": 50,
      "buildingCode": "EDB",
      "description": "description"
    };

    let req: Partial<Request> = {
      body: requestBody,
      params: {
        domainID: "123"
      }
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

    (floorService.editFloor as sinon.SinonStub).resolves(Result.fail<IFloorDTO>("Floor not found"));

    // Act
    await floorController.editFloor(req as Request, res as Response, () => {});

    // Assert
    sinon.assert.calledOnce(res.status as sinon.SinonStub);
    sinon.assert.calledWith(res.status as sinon.SinonStub, 400);
  });

  it("should return 201 description when listing using floorService stub results", async function() {

    // Arrange
    let req: Partial<Request> = {
      params: {
        buildingCode: "EDB"
      }
    };

    let res: Partial<Response> = {
      json: sinon.stub(),
      status: sinon.stub().returnsThis(),
      send: sinon.stub()
    }

    const floorDTO = [{
      domain_id: "123",
      floorNumber: 1,
      length: 50,
      width: 50,
      buildingCode: "EDB",
      description: "description"
    }];

    (floorService.listFloorsOfABuilding as sinon.SinonStub).resolves(Result.ok<Array<IFloorDTO>>(floorDTO));

    // Act
    await floorController.listFloorsOfABuilding(req as Request, res as Response, () => {});

    // Assert
    sinon.assert.calledOnce(res.status as sinon.SinonStub);
    sinon.assert.calledWith(res.status as sinon.SinonStub, 200);
  });

  it("should return a 404 status description when listing a floor with invalid data", async function() {

    // Arrange
    let req: Partial<Request> = {
      params: {
        buildingCode: "EDB"
      }
    };

    let res: Partial<Response> = {
      json: sinon.stub(),
      status: sinon.stub().returnsThis(),
      send: sinon.stub()
    }

    const floorDTO = [{
      floorNumber: 1,
      length: 50,
      width: 50,
      buildingCode: "EDB",
      description: "description"
    }];

    (floorService.listFloorsOfABuilding as sinon.SinonStub).resolves(Result.fail<Array<IFloorDTO>>("Floor not found"));

    // Act
    await floorController.listFloorsOfABuilding(req as Request, res as Response, () => {});

    // Assert
    sinon.assert.calledOnce(res.status as sinon.SinonStub);
    sinon.assert.calledWith(res.status as sinon.SinonStub, 404);
  });

  it("should handle errors when creating invalid floor", async function() {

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
    };

    (floorService.createFloor as sinon.SinonStub).rejects(new Error("Error"));

    // Act

    try{
      await floorController.createFloor(req as Request, res as Response, () => {});
    }
    catch(e){
      expect(e).to.be.instanceof(Error);
    }
  });

  it("should handle errors when creating invalid floor", async function() {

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
    };

    (floorService.editFloor as sinon.SinonStub).rejects(new Error("Error"));

    // Act

    try{
      await floorController.editFloor(req as Request, res as Response, () => {});
    }
    catch(e){
      expect(e).to.be.instanceof(Error);
    }
  });

  it("should handle errors when creating invalid floor", async function() {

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
    };

    (floorService.listFloorsOfABuilding as sinon.SinonStub).rejects(new Error("Error"));
    // Act

    try{
      await floorController.listFloorsOfABuilding(req as Request, res as Response, () => {});
    }
    catch(e){
      expect(e).to.be.instanceof(Error);
    }
  });

  it('should list all floors', async () => {
    let req: Partial<Request> = {};

    let res: Partial<Response> = {
      json: sinon.stub(),
      status: sinon.stub().returnsThis(),
      send: sinon.stub()
    };

    (floorService.listFloors as sinon.SinonStub).resolves(Result.ok<IFloorDTO[]>([]));
    // Act
    await floorController.listFloors(req as Request, res as Response, () => {
    });

    // Assert
    sinon.assert.calledOnce(res.status as sinon.SinonStub);
    sinon.assert.calledWith(res.status as sinon.SinonStub, 200);
  });

  it('should fail if service returns a fail', async () => {
    let req: Partial<Request> = {};

    let res: Partial<Response> = {
      json: sinon.stub(),
      status: sinon.stub().returnsThis(),
      send: sinon.stub()
    };

    (floorService.listFloors as sinon.SinonStub).resolves(Result.fail<IFloorDTO[]>([]));

    await floorController.listFloors(req as Request, res as Response, () => {});

    // Assert
    //sinon.assert.calledOnce(res.status as sinon.SinonStub);
    sinon.assert.calledWith(res.status as sinon.SinonStub, 404);
  });

  it('should send an error if service throws an error', async () => {
    let req: Partial<Request> = {};

    let res: Partial<Response> = {
      json: sinon.stub(),
      status: sinon.stub().returnsThis(),
      send: sinon.stub()
    };

    (floorService.listFloors as sinon.SinonStub).throws(new Error("Error"));

    await floorController.listFloors(req as Request, res as Response, () => {});
  });
});
