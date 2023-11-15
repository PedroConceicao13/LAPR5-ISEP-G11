//@ts-ignore
import assert from "assert";
import {Request, Response} from "express";
//@ts-ignore
import sinon from "sinon";
import RobotService from "../../../src/services/robotService";
import RobotController from "../../../src/controllers/robotController";
import IRobotDTO from "../../../src/dto/IRobotDTO";
import {Result} from "../../../src/core/logic/Result";

describe('robotController', () => {
  let robotService: RobotService;
  let robotController: RobotController;

  beforeEach(function() {
    robotService = sinon.createStubInstance(RobotService);
    robotController = new RobotController(robotService as any);
  });

  it('should be defined', async () => {
    assert(robotController);
  });

  it('should return a 201 status code when creating a robot with valid data', async () => {
    const robotDTO = {
      nickname: "test",
      serialNumber: "123",
      code: "123",
      robotTypeCode: "123"
    } as IRobotDTO;

    let req: Partial<Request> = {
      body: robotDTO
    };

    let res: Partial<Response> = {
      json: sinon.stub(),
      status: sinon.stub().returnsThis(),
      send: sinon.stub()
    };

    // stub setup
    (robotService.createRobot as sinon.SinonStub).resolves(Result.ok<IRobotDTO>(robotDTO));

    await robotController.createRobot(req as Request, res as Response, () => {});

    // Assert
    sinon.assert.calledOnce(res.status as sinon.SinonStub);
    sinon.assert.calledWith(res.status as sinon.SinonStub, 201);
  });

  it('should return a 400 status code when creating a robot with invalid data', async () => {
    const robotDTO = {
      nickname: "test",
      serialNumber: "123",
      code: "123",
      robotTypeCode: "123"
    } as IRobotDTO;

    let req: Partial<Request> = {
      body: robotDTO
    };

    let res: Partial<Response> = {
      json: sinon.stub(),
      status: sinon.stub().returnsThis(),
      send: sinon.stub()
    };

    // stub setup
    (robotService.createRobot as sinon.SinonStub).resolves(Result.fail<IRobotDTO>("Robot not found"));

    await robotController.createRobot(req as Request, res as Response, () => {});

    // Assert
    sinon.assert.calledOnce(res.status as sinon.SinonStub);
    sinon.assert.calledWith(res.status as sinon.SinonStub, 400);
  });

  it('should return a 200 status code when disabling an existing robot', async () => {
    const robotDTO = {
      nickname: "test",
      serialNumber: "123",
      code: "123",
      robotTypeCode: "123"
    } as IRobotDTO;

    let req: Partial<Request> = {
      params: {
        code: "123"
      }
    };

    let res: Partial<Response> = {
      json: sinon.stub(),
      status: sinon.stub().returnsThis(),
      send: sinon.stub()
    };

    // stub setup
    (robotService.disableRobot as sinon.SinonStub).resolves(Result.ok<IRobotDTO>(robotDTO));

    await robotController.disableRobot(req as Request, res as Response, () => {});

    // Assert
    sinon.assert.calledOnce(res.status as sinon.SinonStub);
    sinon.assert.calledWith(res.status as sinon.SinonStub, 200);
  })

  it('should return a 404 status code when disabling a robot that does not exist', async () => {
    let req: Partial<Request> = {
      params: {
        code: "123"
      }
    };

    let res: Partial<Response> = {
      json: sinon.stub(),
      status: sinon.stub().returnsThis(),
      send: sinon.stub()
    };

    // stub setup
    (robotService.disableRobot as sinon.SinonStub).resolves(Result.fail<IRobotDTO>("Robot not found"));

    await robotController.disableRobot(req as Request, res as Response, () => {});

    // Assert
    sinon.assert.calledOnce(res.status as sinon.SinonStub);
    sinon.assert.calledWith(res.status as sinon.SinonStub, 404);
  });

  it('should return a 200 status code when listing all robots', async () => {
    const robotDTO = {
      nickname: "test",
      serialNumber: "123",
      code: "123",
      robotTypeCode: "123"
    } as IRobotDTO;

    let req: Partial<Request> = {
      params: {
        code: "123"
      }
    };

    let res: Partial<Response> = {
      json: sinon.stub(),
      status: sinon.stub().returnsThis(),
      send: sinon.stub()
    };

    // stub setup
    (robotService.listAllRobots as sinon.SinonStub).resolves(Result.ok<Array<IRobotDTO>>([robotDTO]));

    await robotController.listAllRobots(req as Request, res as Response, () => {});

    // Assert
    sinon.assert.calledOnce(res.status as sinon.SinonStub);
    sinon.assert.calledWith(res.status as sinon.SinonStub, 200);
  })

  it('should return a 404 status code when listing all robots with invalid data', async () => {
    let req: Partial<Request> = {
    };

    let res: Partial<Response> = {
      json: sinon.stub(),
      status: sinon.stub().returnsThis(),
      send: sinon.stub()
    };

    // stub setup
    (robotService.listAllRobots as sinon.SinonStub).resolves(Result.fail<Array<IRobotDTO>>("Robot not found"));

    await robotController.listAllRobots(req as Request, res as Response, () => {});

    // Assert
    sinon.assert.calledOnce(res.status as sinon.SinonStub);
    sinon.assert.calledWith(res.status as sinon.SinonStub, 404);
  })

  it('should run a next function and return the result if service throws an error when create robot', async () => {
    const robotDTO = {
      nickname: "test",
      serialNumber: "123",
      code: "123",
      robotTypeCode: "123"
    } as IRobotDTO;

    let req: Partial<Request> = {
      body: robotDTO
    };

    let res: Partial<Response> = {
      json: sinon.stub(),
      status: sinon.stub().returnsThis(),
      send: sinon.stub()
    };

    // stub setup
    (robotService.createRobot as sinon.SinonStub).withArgs().throws(new Error("a lot of errors"));

    let next = sinon.fake();

    await robotController.createRobot(req as Request, res as Response, next);

    // Assert
    sinon.assert.calledOnce(next as sinon.SinonStub);
  })

  it('should run a next function and return the result if service throws an error when disable', async () => {
    let req: Partial<Request> = {
      params: {
        code: "123"
      }
    };

    let res: Partial<Response> = {
      json: sinon.stub(),
      status: sinon.stub().returnsThis(),
      send: sinon.stub()
    };

    // stub setup
    (robotService.disableRobot as sinon.SinonStub).withArgs().throws(new Error("a lot of errors"));

    let next = sinon.fake();

    await robotController.disableRobot(req as Request, res as Response, next);

    // Assert
    sinon.assert.calledOnce(next as sinon.SinonStub);
  })

  it('should run a next function and return the result if service throws an error when list all', async () => {
    let req: Partial<Request> = {
    };

    let res: Partial<Response> = {
      json: sinon.stub(),
      status: sinon.stub().returnsThis(),
      send: sinon.stub()
    };

    // stub setup
    (robotService.listAllRobots as sinon.SinonStub).withArgs().throws(new Error("a lot of errors"));

    let next = sinon.fake();

    await robotController.listAllRobots(req as Request, res as Response, next);

    // Assert
    sinon.assert.calledOnce(next as sinon.SinonStub);
  })
});
