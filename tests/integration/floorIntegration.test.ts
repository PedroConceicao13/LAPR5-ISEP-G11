import { Request, Response } from "express";
import IFloorService from "../../src/services/IServices/IFloorService";
import FloorController from "../../src/controllers/floorController";
import sinon from "sinon";
import FloorService from "../../src/services/floorService";
import { Result } from "../../src/core/logic/Result";
import IFloorDTO from "../../src/dto/IFloorDTO";
import IFloorRepo from "../../src/services/IRepos/IFloorRepo";
import FloorRepo from "../../src/repos/floorRepo";
import IBuildingRepo from "../../src/services/IRepos/IBuildingRepo";
import { Building } from "../../src/domain/building";
import { Floor } from "../../src/domain/floor";
import BuildingRepo from "../../src/repos/buildingRepo";
import { expect } from "chai";

describe("Robot Type Test Integration Test", function() {

  let floorRepo: IFloorRepo;
  let buildingRepo: IBuildingRepo;
  let floorService: IFloorService;
  let floorController: FloorController;

  beforeEach(function() {
    floorRepo = sinon.createStubInstance(FloorRepo);
    buildingRepo = sinon.createStubInstance(BuildingRepo);
    floorService = new FloorService(floorRepo as any, buildingRepo as any);
    floorController = new FloorController(floorService);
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
    };

    const buildingCode = "EDB";
    const floorDTO = {
      floorNumber: 1,
      length: 50,
      width: 50,
      buildingCode: "EDB",
      description: "description"
    };

    // This is a mock of a building with the building code 'EDB'
    const building = Building.create({
      buildingCode: "EDB",
      name: "Building B",
      maxLength: 100,
      maxWidth: 100,
      description: "description"
    }).getValue();

    building.buildingCode = buildingCode;

    const floor = Floor.create({
      floorNumber: 3,
      length: 50,
      width: 50,
      buildingCode: "EDB",
      description: "description"
    }).getValue();

    (buildingRepo.findByCode as sinon.SinonStub).withArgs(floorDTO.buildingCode).resolves(Result.ok<Building>(building));
    (floorRepo.findByBuildingCodeAndFloorNumber as sinon.SinonStub).resolves(null);

    // Act
    await floorController.createFloor(req as Request, res as Response, () => {});

    // Assert
    sinon.assert.calledOnce(res.status as sinon.SinonStub);
    sinon.assert.calledWith(res.status as sinon.SinonStub, 201);
  });

  it("should not create a valid floor when building does not exist using floorService stub results", async function() {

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

    const floorDTO = {
      floorNumber: 1,
      length: 50,
      width: 50,
      buildingCode: "invalid",
      description: "description"
    };

    const floor = Floor.create({
      floorNumber: 3,
      length: 50,
      width: 50,
      buildingCode: "EDB",
      description: "description"
    }).getValue();

    (buildingRepo.findByCode as sinon.SinonStub).withArgs(floorDTO.buildingCode).resolves(null);
    (floorRepo.findByBuildingCodeAndFloorNumber as sinon.SinonStub).resolves(null);

    // Act
    await floorController.createFloor(req as Request, res as Response, () => {});

    // Assert
    sinon.assert.calledOnce(res.status as sinon.SinonStub);
    sinon.assert.calledWith(res.status as sinon.SinonStub, 404);
  });

  it("should not create a floor when provided with invalid floor data", async function() {

    // Arrange
    let requestBody = {
      "floorNumber": 3, // Invalid floor number
      "length": 50,
      "width": -10,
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

    const buildingCode = "EDB";

    const building = Building.create({
      buildingCode: "EDB",
      name: "Building B",
      maxLength: 100,
      maxWidth: 100,
      description: "description"
    }).getValue();

    building.buildingCode = buildingCode;

    (buildingRepo.findByCode as sinon.SinonStub).withArgs(requestBody.buildingCode).resolves(Result.ok<Building>(building));

    // Act
    await floorController.createFloor(req as Request, res as Response, () => {});

    // Assert
    sinon.assert.calledOnce(res.status as sinon.SinonStub);
    sinon.assert.calledWith(res.status as sinon.SinonStub, 404);

  });


  it("should not create a valid floor when floor number already exists in building using floorService stub results", async function() {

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

    const buildingCode = "EDB";
    const floorDTO = {
      floorNumber: 1,
      length: 50,
      width: 50,
      buildingCode: "EDB",
      description: "description"
    };

    const floor = Floor.create({
      floorNumber: 3,
      length: 50,
      width: 50,
      buildingCode: "EDB",
      description: "description"
    }).getValue();

    // This is a mock of a building with the building code 'EDB'
    const building = Building.create({
      buildingCode: "EDB",
      name: "Building B",
      maxLength: 100,
      maxWidth: 100,
      description: "description"
    }).getValue();

    building.buildingCode = buildingCode;

    (buildingRepo.findByCode as sinon.SinonStub).withArgs(floorDTO.buildingCode).resolves(Result.ok<Building>(building));
    (floorRepo.findByBuildingCodeAndFloorNumber as sinon.SinonStub).resolves(floor);

    // Act
    await floorController.createFloor(req as Request, res as Response, () => {});

    // Assert
    sinon.assert.calledOnce(res.status as sinon.SinonStub);
    sinon.assert.calledWith(res.status as sinon.SinonStub, 404);

  });

  it("should make a valid edit to a floor using floorService stub results", async function() {

    // Arrange
    let requestBody = {
      "floorNumber": 1,
      "length": 50,
      "width": 50,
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
    };

    const floor = Floor.create({
      floorNumber: 3,
      length: 50,
      width: 50,
      buildingCode: "EDB",
      description: "description"
    }).getValue();

    (floorRepo.findByDomainId as sinon.SinonStub).withArgs('123').resolves(floor);

    // Act
    await floorController.editFloor(req as Request, res as Response, () => {});

    // Assert
    sinon.assert.calledOnce(res.status as sinon.SinonStub);
    sinon.assert.calledWith(res.status as sinon.SinonStub, 201);

  });

  it("should not make a valid edit to a floor when floor not found using floorService stub results", async function() {

    // Arrange
    let requestBody = {
      "floorNumber": 1,
      "length": 50,
      "width": 50,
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
    };

    const floorDTO = {
      floorNumber: 1,
      length: 50,
      width: 50,
      buildingCode: "EDB",
      description: "description"
    };

    (floorRepo.findByDomainId as sinon.SinonStub).withArgs('123').resolves(null);

    // Act
    await floorController.editFloor(req as Request, res as Response, () => {});

    // Assert
    sinon.assert.calledOnce(res.status as sinon.SinonStub);
    sinon.assert.calledWith(res.status as sinon.SinonStub, 404);

  });

  it("should make a valid list of floors of a building using floorService stub results", async function() {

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
    };

    const floor = Floor.create({
      floorNumber: 3,
      length: 50,
      width: 50,
      buildingCode: "EDB",
      description: "description"
    }).getValue();

    (floorRepo.findByBuildingCode as sinon.SinonStub).withArgs('EDB').resolves([floor]);

    // Act
    await floorController.listFloorsOfABuilding(req as Request, res as Response, () => {});

    // Assert
    sinon.assert.calledOnce(res.status as sinon.SinonStub);
    sinon.assert.calledWith(res.status as sinon.SinonStub, 201);

  });

  it("should not make a valid list of floors of a building when building not found using floorService stub results", async function() {

    // Arrange
    let req: Partial<Request> = {
      params: {
        buildingCode: "invalid"
      }
    };

    let res: Partial<Response> = {
      json: sinon.stub(),
      status: sinon.stub().returnsThis(),
      send: sinon.stub()
    };

    (floorRepo.findByBuildingCode as sinon.SinonStub).withArgs('invalid').resolves(null);

    // Act
    await floorController.listFloorsOfABuilding(req as Request, res as Response, () => {});

    // Assert
    sinon.assert.calledOnce(res.status as sinon.SinonStub);
    sinon.assert.calledWith(res.status as sinon.SinonStub, 404);

  });

  it("should handle the error on the list floors", async function() {

    // Arrange
    let req: Partial<Request> = {
      params: {
        buildingCode: "invalid"
      }
    };

    let res: Partial<Response> = {
      json: sinon.stub(),
      status: sinon.stub().returnsThis(),
      send: sinon.stub()
    };

    (floorRepo.findByBuildingCode as sinon.SinonStub).withArgs('invalid').throwsException("Error");

    try{
      // Act
      await floorController.listFloorsOfABuilding(req as Request, res as Response, () => {});
    }
    catch(e){
      // Assert
      expect(e).to.be.instanceof(Error);
    }

  });

  it("should handle the error on the edit floor", async function() {

    // Arrange
    let requestBody = {
      "floorNumber": 1,
      "length": 50,
      "width": 50,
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
    };

    (floorRepo.findByDomainId as sinon.SinonStub).withArgs('123').throwsException("Error");

    try{
      // Act
      await floorController.editFloor(req as Request, res as Response, () => {});
    }
    catch(e){
      // Assert
      expect(e).to.be.instanceof(Error);
    }

  });

  it("should handle the error on the create floor", async function() {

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

    const buildingCode = "EDB";
    const floorDTO = {
      floorNumber: 1,
      length: 50,
      width: 50,
      buildingCode: "EDB",
      description: "description"
    };

    // This is a mock of a building with the building code 'EDB'
    const building = Building.create({
      buildingCode: "EDB",
      name: "Building B",
      maxLength: 100,
      maxWidth: 100,
      description: "description"
    }).getValue();

    building.buildingCode = buildingCode;

    const floor = Floor.create({
      floorNumber: 3,
      length: 50,
      width: 50,
      buildingCode: "EDB",
      description: "description"
    }).getValue();

    (buildingRepo.findByCode as sinon.SinonStub).withArgs(floorDTO.buildingCode).throwsException("Error");
    (floorRepo.findByBuildingCodeAndFloorNumber as sinon.SinonStub).throwsException("Error");

    try{
      // Act
      await floorController.createFloor(req as Request, res as Response, () => {});
    }
    catch(e){
      // Assert
      expect(e).to.be.instanceof(Error);
    }
  });

});
