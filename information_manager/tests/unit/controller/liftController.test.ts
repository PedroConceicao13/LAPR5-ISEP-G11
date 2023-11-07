import LiftService from "../../../src/services/liftService";
import LiftController from "../../../src/controllers/liftController";
import {Request, Response} from "express";
import sinon from "sinon";
import assert from "assert";
import {Result} from "../../../src/core/logic/Result";

describe('liftController', () => {
  let liftService: LiftService;
  let liftController: LiftController;

  beforeEach(function() {
    liftService = sinon.createStubInstance(LiftService);
    liftController = new LiftController(liftService as any);
  })

  it('should be defined', async () => {
    assert(liftController);
  })

  it('should return a 201 status code when creating a lift with valid data', async () => {
    const liftDTO = {
      domainID: "test",
      buildingCode: "123",
      liftCode: "123",
      liftType: "123"
    };

    let req: Partial<Request> = {
      body: liftDTO
    };

    let res: Partial<Response> = {
      json: sinon.stub(),
      status: sinon.stub().returnsThis(),
      send: sinon.stub()
    };

    // stub setup
    (liftService.createLift as sinon.SinonStub).resolves(Result.ok(liftDTO));

    await liftController.createLift(req as Request, res as Response, () => {
    });

    // Assert
    sinon.assert.calledOnce(res.status as sinon.SinonStub);
    sinon.assert.calledWith(res.status as sinon.SinonStub, 201);
  })

  it('should return a 400 status code when creating a lift with invalid data', async () => {
    const liftDTO = {
      domainID: "test",
      buildingCode: "123",
      liftCode: "123",
      liftType: "123"
    };

    let req: Partial<Request> = {
      body: liftDTO
    };

    let res: Partial<Response> = {
      json: sinon.stub(),
      status: sinon.stub().returnsThis(),
      send: sinon.stub()
    };

    // stub setup
    (liftService.createLift as sinon.SinonStub).resolves(Result.fail(liftDTO));

    await liftController.createLift(req as Request, res as Response, () => {
    });

    // Assert
    sinon.assert.calledOnce(res.status as sinon.SinonStub);
    sinon.assert.calledWith(res.status as sinon.SinonStub, 400);
  })

  it('should return a 200 status code when editing a lift with valid data', async () => {
    const liftDTO = {
      domainID: "test",
      buildingCode: "123",
      liftCode: "123",
      liftType: "123"
    };

    let req: Partial<Request> = {
      body: liftDTO,
      params: {
        domainID: "test"
      }
    };

    let res: Partial<Response> = {
      json: sinon.stub(),
      status: sinon.stub().returnsThis(),
      send: sinon.stub()
    };

    // stub setup
    (liftService.editLift as sinon.SinonStub).resolves(Result.ok(liftDTO));

    await liftController.editLift(req as Request, res as Response, () => {
    });

    // Assert
    sinon.assert.calledOnce(res.status as sinon.SinonStub);
    sinon.assert.calledWith(res.status as sinon.SinonStub, 200);
  })

  it('should return a 400 status code when editing a lift with invalid data', async () => {
    const liftDTO = {
      domainID: "test",
      buildingCode: "123",
      liftCode: "123",
      liftType: "123"
    };

    let req: Partial<Request> = {
      body: liftDTO,
      params: {
        domainID: "test"
      }
    };

    let res: Partial<Response> = {
      json: sinon.stub(),
      status: sinon.stub().returnsThis(),
      send: sinon.stub()
    };

    // stub setup
    (liftService.editLift as sinon.SinonStub).resolves(Result.fail(liftDTO));

    await liftController.editLift(req as Request, res as Response, () => {
    });

    // Assert
    sinon.assert.calledOnce(res.status as sinon.SinonStub);
    sinon.assert.calledWith(res.status as sinon.SinonStub, 400);
  })

  it('should return a 200 status code when listing lifts of a building with valid data', async () => {
    const liftDTO = {
      domainID: "test",
      buildingCode: "123",
      liftCode: "123",
      liftType: "123"
    };

    let req: Partial<Request> = {
      params: {
        buildingCode: "test"
      }
    };

    let res: Partial<Response> = {
      json: sinon.stub(),
      status: sinon.stub().returnsThis(),
      send: sinon.stub()
    };

    // stub setup
    (liftService.listLiftsOfABuilding as sinon.SinonStub).resolves(Result.ok([liftDTO]));

    await liftController.listLiftsOfABuilding(req as Request, res as Response, () => {
    });

    // Assert
    sinon.assert.calledOnce(res.status as sinon.SinonStub);
    sinon.assert.calledWith(res.status as sinon.SinonStub, 200);
  })

  it('should return a 404 status code when listing lifts of a building with invalid data', async () => {
    const liftDTO = {
      domainID: "test",
      buildingCode: "123",
      liftCode: "123",
      liftType: "123"
    };

    let req: Partial<Request> = {
      params: {
        buildingCode: "test"
      }
    };

    let res: Partial<Response> = {
      json: sinon.stub(),
      status: sinon.stub().returnsThis(),
      send: sinon.stub()
    };

    // stub setup
    (liftService.listLiftsOfABuilding as sinon.SinonStub).resolves(Result.fail([liftDTO]));

    await liftController.listLiftsOfABuilding(req as Request, res as Response, () => {
    });

    // Assert
    sinon.assert.calledOnce(res.status as sinon.SinonStub);
    sinon.assert.calledWith(res.status as sinon.SinonStub, 404);
  })

  it('should run the next function and return the result if service throws an error when creating a lift', async () => {
    const liftDTO = {
      domainID: "test",
      buildingCode: "123",
      liftCode: "123",
      liftType: "123"
    };

    let req: Partial<Request> = {
      body: liftDTO
    };

    let res: Partial<Response> = {
      json: sinon.stub(),
      status: sinon.stub().returnsThis(),
      send: sinon.stub(),
      sendStatus: sinon.stub()
    };

    // stub setup
    (liftService.createLift as sinon.SinonStub).throws(new Error("test"));

    let next = sinon.fake();

    await liftController.createLift(req as Request, res as Response, next);

    // Assert
    sinon.assert.calledOnce(next as sinon.SinonStub);
  })

  it('should run the next function and return the result if service throws an error when editing a lift', async () => {
    const liftDTO = {
      domainID: "test",
      buildingCode: "123",
      liftCode: "123",
      liftType: "123"
    };

    let req: Partial<Request> = {
      body: liftDTO,
      params: {
        domainID: "test"
      }
    };

    let res: Partial<Response> = {
      json: sinon.stub(),
      status: sinon.stub().returnsThis(),
      send: sinon.stub(),
      sendStatus: sinon.stub()
    };

    // stub setup
    (liftService.editLift as sinon.SinonStub).throws(new Error("test"));

    let next = sinon.fake();

    await liftController.editLift(req as Request, res as Response, next);

    // Assert
    sinon.assert.calledOnce(next as sinon.SinonStub);
  })

  it('should run the next function and return the result if service throws an error when listing lifts of a building', async () => {
    let req: Partial<Request> = {
      params: {
        buildingCode: "test"
      }
    };

    let res: Partial<Response> = {
      json: sinon.stub(),
      status: sinon.stub().returnsThis(),
      send: sinon.stub(),
      sendStatus: sinon.stub()
    };

    // stub setup
    (liftService.listLiftsOfABuilding as sinon.SinonStub).throws(new Error("test"));

    let next = sinon.fake();

    await liftController.listLiftsOfABuilding(req as Request, res as Response, next);

    // Assert
    sinon.assert.calledOnce(next as sinon.SinonStub);
  })
})
