//@ts-ignore
import sinon from "sinon";

import IRobotRepo from "../../src/services/IRepos/IRobotRepo";
import IRobotTypeRepo from "../../src/services/IRepos/IRobotTypeRepo";
import IRobotService from "../../src/services/IServices/IRobotService";
import IRobotController from "../../src/controllers/IControllers/IRobotController";
import RobotRepo from "../../src/repos/robotRepo";
import RobotTypeRepo from "../../src/repos/robotTypeRepo";
import RobotService from "../../src/services/robotService";
import RobotController from "../../src/controllers/robotController";
import IRobotDTO from "../../src/dto/IRobotDTO";
import { Request, Response } from "express";
import {Robot} from "../../src/domain/robot/robot";
import {Result} from "../../src/core/logic/Result";

describe('Robot Test Integration Test', function () {
  let robotRepo: IRobotRepo;
  let robotTypeRepo: IRobotTypeRepo;
  let robotService: IRobotService;
  let robotController: IRobotController;

  beforeEach(function () {
    robotRepo = sinon.createStubInstance(RobotRepo);
    robotTypeRepo = sinon.createStubInstance(RobotTypeRepo);
    robotService = new RobotService(robotRepo as any, robotTypeRepo as any);
    robotController = new RobotController(robotService as any);
  })

  it('should create a valid robot using RobotController and RobotService', async function () {
    // Configuração
    let req: Partial<Request> = {
      body: {
        nickname: 'nickname',
        serialNumber: 'serialNumber',
        code: 'code',
        robotTypeCode: 'robotTypeCode',
      } as IRobotDTO
    };

    let res: Partial<Response> = {
      json: sinon.stub(),
      status: sinon.stub().returnsThis(),
      send: sinon.stub()
    };

    // Execução
    await robotController.createRobot(req as Request, res as Response, () => {});

    // Verificação
    sinon.assert.calledOnce(res.status as sinon.SinonStub);
    sinon.assert.calledWith(res.status as sinon.SinonStub, 201);
  })

  it('should not create a robot with invalid data', async function () {
    // Configuração
    let req: Partial<Request> = {
      body: {
        nickname: '',
        serialNumber: '',
        code: '',
        robotTypeCode: '',
      } as IRobotDTO
    };

    let res: Partial<Response> = {
      json: sinon.stub(),
      status: sinon.stub().returnsThis(),
      send: sinon.stub()
    };

    // Execução
    await robotController.createRobot(req as Request, res as Response, () => {});

    // Verificação
    sinon.assert.calledOnce(res.status as sinon.SinonStub);
    sinon.assert.calledWith(res.status as sinon.SinonStub, 400);
  })

  it('should fail if save throws an exception', async function () {
    // Configuração
    let req: Partial<Request> = {
      body: {
        nickname: 'nickname',
        serialNumber: 'serialNumber',
        code: 'code',
        robotTypeCode: 'robotTypeId',
      } as IRobotDTO
    };

    let res: Partial<Response> = {
      json: sinon.stub(),
      status: sinon.stub().returnsThis(),
      send: sinon.stub()
    };

    (robotRepo.save as sinon.SinonStub).throws();

    // Execução
    await robotController.createRobot(req as Request, res as Response, () => {});

    // Verificação
    sinon.assert.calledOnce(res.status as sinon.SinonStub);
    sinon.assert.calledWith(res.status as sinon.SinonStub, 400);
  })

  it('should disable a valid robot using RobotController and RobotService', async function () {
    const robot = Robot.create({
        nickname: 'nickname',
        serialNumber: 'serialNumber',
        code: 'code',
        robotTypeCode: 'robotType',
      } as IRobotDTO
    ).getValue();

    // Configuração
    let req: Partial<Request> = {
      params: {
        code: 'code',
      }
    };

    let res: Partial<Response> = {
      json: sinon.stub(),
      status: sinon.stub().returnsThis(),
      send: sinon.stub()
    };

    // Execução
    (robotRepo.findByCode as sinon.SinonStub).withArgs(req.params.code).resolves(robot)
    await robotController.disableRobot(req as Request, res as Response, () => {});

    // Verificação
    sinon.assert.calledOnce(res.status as sinon.SinonStub);
    sinon.assert.calledWith(res.status as sinon.SinonStub, 200);
  })

  it('should not disable a robot from null code', async function () {
    // Configuração
    let req: Partial<Request> = {
      params: {
        code: null,
      }
    };

    let res: Partial<Response> = {
      json: sinon.stub(),
      status: sinon.stub().returnsThis(),
      send: sinon.stub()
    };

    // Execução
    await robotController.disableRobot(req as Request, res as Response, () => {});

    // Verificação
    sinon.assert.calledOnce(res.status as sinon.SinonStub);
    sinon.assert.calledWith(res.status as sinon.SinonStub, 404);
  })

  it('should not disable a robot from undefined code', async function () {
    // Configuração
    let req: Partial<Request> = {
      params: {
        code: undefined,
      }
    };

    let res: Partial<Response> = {
      json: sinon.stub(),
      status: sinon.stub().returnsThis(),
      send: sinon.stub()
    };

    // Execução
    await robotController.disableRobot(req as Request, res as Response, () => {});

    // Verificação
    sinon.assert.calledOnce(res.status as sinon.SinonStub);
    sinon.assert.calledWith(res.status as sinon.SinonStub, 404);
  })

  it('should not disable a robot if code is not found', async function () {
    // Configuração
    let req: Partial<Request> = {
      params: {
        code: 'code',
      }
    };

    let res: Partial<Response> = {
      json: sinon.stub(),
      status: sinon.stub().returnsThis(),
      send: sinon.stub()
    };

    (robotRepo.findByCode as sinon.SinonStub).withArgs(req.params.code).resolves(null);

    // Execução
    await robotController.disableRobot(req as Request, res as Response, () => {});

    // Verificação
    sinon.assert.calledOnce(res.status as sinon.SinonStub);
    sinon.assert.calledWith(res.status as sinon.SinonStub, 404);
  })

  it ('should not disable a robot if disable fails', async function () {
    // Configuração
    let req: Partial<Request> = {
      params: {
        code: 'code',
      }
    };

    let res: Partial<Response> = {
      json: sinon.stub(),
      status: sinon.stub().returnsThis(),
      send: sinon.stub()
    };

    (robotRepo.findByCode as sinon.SinonStub).withArgs(req.params.code).resolves({
      disable: sinon.stub().returns({
        isFailure: true,
        errorValue: sinon.stub().returns('error'),
      })
    });

    // Execução
    await robotController.disableRobot(req as Request, res as Response, () => {});

    // Verificação
    sinon.assert.calledOnce(res.status as sinon.SinonStub);
    sinon.assert.calledWith(res.status as sinon.SinonStub, 404);
  })

  it ('should not disable a robot if save throws an exception', async function () {
    // Configuração
    const robot = Robot.create({
        nickname: 'nickname',
        serialNumber: 'serialNumber',
        code: 'code',
        robotTypeCode: 'robotType',
      } as IRobotDTO
    ).getValue();

    let req: Partial<Request> = {
      params: {
        code: 'code',
      }
    };

    let res: Partial<Response> = {
      json: sinon.stub(),
      status: sinon.stub().returnsThis(),
      send: sinon.stub()
    };

    (robotRepo.findByCode as sinon.SinonStub).withArgs(req.params.code).resolves(Result.ok<Robot>(robot));
    (robotRepo.save as sinon.SinonStub).throws();

    // Execução
    await robotController.disableRobot(req as Request, res as Response, () => {});

    // Verificação
    sinon.assert.calledOnce(res.status as sinon.SinonStub);
    sinon.assert.calledWith(res.status as sinon.SinonStub, 404);
  })

  it('should list all robots using RobotController and RobotService', async function () {
    // Configuração
    let req: Partial<Request> = {
    };

    let res: Partial<Response> = {
      json: sinon.stub(),
      status: sinon.stub().returnsThis(),
      send: sinon.stub()
    };

    // Execução
    (robotRepo.findAll as sinon.SinonStub).resolves([Robot.create({
        nickname: 'nickname',
        serialNumber: 'serialNumber',
        code: 'code',
        robotTypeCode: 'robotType',
    } as IRobotDTO).getValue()]);
    await robotController.listAllRobots(req as Request, res as Response, () => {});

    // Verificação
    sinon.assert.calledOnce(res.status as sinon.SinonStub);
    sinon.assert.calledWith(res.status as sinon.SinonStub, 200);
  })

  it('should not list all robots if findAll throws an exception', async function () {
    // Configuração
    let req: Partial<Request> = {
    };

    let res: Partial<Response> = {
      json: sinon.stub(),
      status: sinon.stub().returnsThis(),
      send: sinon.stub()
    };

    (robotRepo.findAll as sinon.SinonStub).throws();

    // Execução
    await robotController.listAllRobots(req as Request, res as Response, () => {});

    // Verificação
    sinon.assert.calledOnce(res.status as sinon.SinonStub);
    sinon.assert.calledWith(res.status as sinon.SinonStub, 404);
  })
})
