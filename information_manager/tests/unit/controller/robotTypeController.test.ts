import {Request, Response} from "express";
// @ts-ignore
import sinon from "sinon";
import {expect} from "chai";
import {Result} from "../../../src/core/logic/Result";
import RobotTypeService from "../../../src/services/robotTypeService";
import RobotTypeController from "../../../src/controllers/robotTypeController";
import {TaskType} from "../../../src/domain/robot_type/taskType";
import IRobotTypeDTO from "../../../src/dto/IRobotTypeDTO";

describe("RobotTypeController", function () {

  let robotTypeService: RobotTypeService;
  let robotTypeController: RobotTypeController;

  beforeEach(function () {
    robotTypeService = sinon.createStubInstance(RobotTypeService);
    robotTypeController = new RobotTypeController(robotTypeService as any);
  });

  it("should create a valid robotType using robotTypeService stub results", async function () {


    let requestBody = {
      code: "test",
      brand: "test",
      model: "test",
      taskType: [TaskType.DELIVERY]
    };

    let req: Partial<Request> = {
      body: requestBody
    };

    let res: Partial<Response> = {
      json: sinon.stub(),
      status: sinon.stub().returnsThis(),
      send: sinon.stub()
    };

    const robotTypeDTO = {
      domainId: "test",
      code: "test",
      brand: "test",
      model: "test",
      taskType: [TaskType.DELIVERY]
    };

    (robotTypeService.createRobotType as sinon.SinonStub).resolves(Result.ok<IRobotTypeDTO>(robotTypeDTO));

    await robotTypeController.createRobotType(req as Request, res as Response, () => {
    });

    sinon.assert.calledOnce(res.status as sinon.SinonStub);
    sinon.assert.calledWith(res.status as sinon.SinonStub, 201);
  });

  it("should return a 404 status code when creating a robotType with invalid data", async function () {

    let requestBody = {
      code: "test",
      brand: "test",
      model: "test",
      taskType: [TaskType.DELIVERY]
    };

    let req: Partial<Request> = {
      body: requestBody
    };

    let res: Partial<Response> = {
      json: sinon.stub(),
      status: sinon.stub().returnsThis(),
      send: sinon.stub()
    };

    const robotTypeDTO = {
      code: "test",
      brand: "test",
      model: "test",
      taskType: [TaskType.DELIVERY]
    };

    (robotTypeService.createRobotType as sinon.SinonStub).resolves(Result.fail<IRobotTypeDTO>("Invalid data"));

    await robotTypeController.createRobotType(req as Request, res as Response, () => {
    });

    sinon.assert.calledOnce(res.status as sinon.SinonStub);
    sinon.assert.calledWith(res.status as sinon.SinonStub, 400);
  });

  it("should handle the error when robotType creation fails", async function () {

    let requestBody = {
      code: "test",
      brand: "test",
      model: "test",
      taskType: [TaskType.DELIVERY]
    };

    let req: Partial<Request> = {
      body: requestBody
    };

    let res: Partial<Response> = {
      json: sinon.stub(),
      status: sinon.stub().returnsThis(),
      send: sinon.stub()
    };

    const robotTypeDTO = {
      code: "test",
      brand: "test",
      model: "test",
      taskType: [TaskType.DELIVERY]
    };

    (robotTypeService.createRobotType as sinon.SinonStub).rejects(new Error("Error"));

    try {
      await robotTypeController.createRobotType(req as Request, res as Response, () => {
      });
    } catch (e) {
      expect(e.message).to.equal('Error');
    }
  });

  it('should list all passages', async () => {
    let req: Partial<Request> = {};

    let res: Partial<Response> = {
      json: sinon.stub(),
      status: sinon.stub().returnsThis(),
      send: sinon.stub()
    };

    (robotTypeService.listRobotTypes as sinon.SinonStub).resolves(Result.ok<IRobotTypeDTO[]>([]));
    // Act
    await robotTypeController.listRobotTypes(req as Request, res as Response, () => {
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

    (robotTypeService.listRobotTypes as sinon.SinonStub).resolves(Result.fail<IRobotTypeDTO[]>([]));

    await robotTypeController.listRobotTypes(req as Request, res as Response, () => {
    });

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

    (robotTypeService.listRobotTypes as sinon.SinonStub).throws(new Error("Error"));

    await robotTypeController.listRobotTypes(req as Request, res as Response, () => {
    });
  });
});
