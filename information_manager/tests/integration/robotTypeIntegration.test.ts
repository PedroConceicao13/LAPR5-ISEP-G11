import sinon from "sinon";
import { expect } from "chai";
import { Request, Response } from "express";
import IRobotTypeRepo from "../../src/services/IRepos/IRobotTypeRepo";
import IRobotTypeService from "../../src/services/IServices/IRobotTypeService";
import IRobotTypeController from "../../src/controllers/IControllers/IRobotTypeController";
import RobotTypeRepo from "../../src/repos/robotTypeRepo";
import RobotTypeService from "../../src/services/robotTypeService";
import RobotTypeController from "../../src/controllers/robotTypeController";
import assert from "assert";


describe("Robot Type Integration Test", function() {

  let robotTypeRepo: IRobotTypeRepo;
  let robotTypeService: IRobotTypeService;
  let robotTypeController: IRobotTypeController;

  beforeEach(function() {
    robotTypeRepo = sinon.createStubInstance(RobotTypeRepo);
    robotTypeService = new RobotTypeService(robotTypeRepo as any);
    robotTypeController = new RobotTypeController(robotTypeService);
  });

  it("should create a robot type with mocked results", async function() {

    // Arrange
    let requestBody = {
      description: "test",
      brand: "test",
      model: "test",
      taskType: ["SURVEILLANCE", "DELIVERY"]
    };

    let req: Partial<Request> = {
      body: requestBody
    };

    let res: Partial<Response> = {
      json: sinon.stub(),
      status: sinon.stub().returnsThis(),
      send: sinon.stub()
    };

    // Act
    await robotTypeController.createRobotType(req as Request, res as Response, () => {});

    // Assert
    sinon.assert.calledOnce(res.status as sinon.SinonStub);
    sinon.assert.calledWith(res.status as sinon.SinonStub, 201);
  });

  it("should not create a robot type with invalid description", async function() {

    // Arrange
    let requestBody = {
      description: "type description type description type description",
      brand: "test",
      model: "test",
      taskType: ["SURVEILLANCE", "DELIVERY"]
    };

    let req: Partial<Request> = {
      body: requestBody
    };

    let res: Partial<Response> = {
      json: sinon.stub(),
      status: sinon.stub().returnsThis(),
      send: sinon.stub()
    };

    // Act
    await robotTypeController.createRobotType(req as Request, res as Response, () => {});

    // Assert
    sinon.assert.calledOnce(res.status as sinon.SinonStub);
    sinon.assert.calledWith(res.status as sinon.SinonStub, 400);
  });

  it("should not create a robot type with invalid brand", async function() {

    // Arrange
    let requestBody = {
      description: "test",
      brand: "type brand type brand type brand type brand type brand type brand type brand type brand",
      model: "test",
      taskType: ["SURVEILLANCE", "DELIVERY"]
    };

    let req: Partial<Request> = {
      body: requestBody
    };

    let res: Partial<Response> = {
      json: sinon.stub(),
      status: sinon.stub().returnsThis(),
      send: sinon.stub()
    };

    // Act
    await robotTypeController.createRobotType(req as Request, res as Response, () => {});

    // Assert
    sinon.assert.calledOnce(res.status as sinon.SinonStub);
    sinon.assert.calledWith(res.status as sinon.SinonStub, 400);
  });

  it("should not create a robot type with invalid model", async function() {

    // Arrange
    let requestBody = {
      description: "test",
      brand: "test",
      model: "model model model model model model model model model model model model model model model model model",
      taskType: ["SURVEILLANCE", "DELIVERY"]
    };

    let req: Partial<Request> = {
      body: requestBody
    };

    let res: Partial<Response> = {
      json: sinon.stub(),
      status: sinon.stub().returnsThis(),
      send: sinon.stub()
    };

    // Act
    await robotTypeController.createRobotType(req as Request, res as Response, () => {});

    // Assert
    sinon.assert.calledOnce(res.status as sinon.SinonStub);
    sinon.assert.calledWith(res.status as sinon.SinonStub, 400);

  });

  it("should handle the error when robotType creation fails", async function() {


    // Arrange
    let requestBody = {
      description: "test",
      brand: null,
      model: "test",
      taskType: ["SURVEILLANCE", "DELIVERY"]
    };

    let req: Partial<Request> = {
      body: requestBody
    };

    let res: Partial<Response> = {
      json: sinon.stub(),
      status: sinon.stub().returnsThis(),
      send: sinon.stub()
    };
    try{
      await robotTypeController.createRobotType(req as Request, res as Response, () => {});
    }
    catch(e){
      expect(e.message).to.equal('Test error');
    }

  });

  it("should throw an error when createRobotType fails", async function() {

    // Arrange
    let req: Partial<Request> = {
      body: {
        description: "test",
        brand: null,
        model: "test",
        taskType: ["SURVEILLANCE", "DELIVERY"]
      }
    };

    let res: Partial<Response> = {
      json: sinon.stub(),
      status: sinon.stub().returnsThis(),
      send: sinon.stub()
    };

    // Stub the save method to throw an error
    (robotTypeRepo.save as sinon.SinonStub).throwsException("Error");

    // Act and Assert
    try {
      await robotTypeController.createRobotType(req as Request, res as Response, () => {});
    } catch (e) {
      expect(e).to.be.instanceof(Error); // Check that an error was thrown
    }
  });
});
