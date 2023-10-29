import { expect } from "chai";
import { NextFunction, Request, Response } from "express";
import sinon from "sinon";
import { instance, mock, when } from "ts-mockito";
import sinonChai from "sinon-chai";
import chai from "chai";
import IPassageService from "../../src/services/IServices/IPassageService";
import PassageController from "../../src/controllers/passageController";
import IPassageRepo from "../../src/services/IRepos/IPassageRepo";
import IBuildingRepo from "../../src/services/IRepos/IBuildingRepo";
import IFloorRepo from "../../src/services/IRepos/IFloorRepo";
import PassageService from "../../src/services/passageService";
import PassageRepo from "../../src/repos/passageRepo";
import FloorRepo from "../../src/repos/floorRepo";
import BuildingRepo from "../../src/repos/buildingRepo";
import { UniqueEntityID } from "../../src/core/domain/UniqueEntityID";
import { Floor } from "../../src/domain/floor";
import { Passage } from "../../src/domain/passage";



chai.use(sinonChai);

describe("Passage Integration", function() {

  let passageService: IPassageService;
  let passageController: PassageController;
  let passageRepo: IPassageRepo;
  let floorRepo: IFloorRepo;
  let buildingRepo: IBuildingRepo;

beforeEach(function() {
  passageRepo = sinon.createStubInstance(PassageRepo);
  floorRepo = sinon.createStubInstance(FloorRepo);
  buildingRepo = sinon.createStubInstance(BuildingRepo);
  passageService = new PassageService(passageRepo as any, floorRepo as any, buildingRepo as any);
  passageController = new PassageController(passageService);
});

it ("should create a valid passage using repo stub results", async function() {

  const id = new UniqueEntityID("212323");
  const id2 = new UniqueEntityID("212323555");


  let requestBody = {
    "floorAId": id.toString(),
    "floorBId": id2.toString(),
  };

  let req: Partial<Request> = {
    body: requestBody
  };

  let res: Partial<Response> = {
    json: sinon.stub(),
    status: sinon.stub().returnsThis(),
    send: sinon.stub()
  };

  let next: Partial<NextFunction> = {};



  const floor = Floor.create({
    floorNumber: 3,
    length: 50,
    width: 50,
    buildingCode: "EDB",
    description: "description"
  }, id).getValue();

  const floor2 = Floor.create({
    floorNumber: 3,
    length: 50,
    width: 50,
    buildingCode: "EDBA",
    description: "description"
  }, id2).getValue();

  (floorRepo.findByDomainId as sinon.SinonStub).withArgs(id.toString()).resolves(floor);
  (floorRepo.findByDomainId as sinon.SinonStub).withArgs(id2.toString()).resolves(floor2);

  await passageController.createPassage(req as Request, res as Response, next as NextFunction);

  sinon.assert.calledOnce(res.status as sinon.SinonStub);
  sinon.assert.calledWith(res.status as sinon.SinonStub, 201);

});

it ("should not create a valid passage using repo stub results missing an argument", async function() {

    const id = new UniqueEntityID("212323");
    const id2 = new UniqueEntityID("212323555");

    let requestBody = {
      "floorAId": id.toString(),
      "floorBId": id2.toString(),
    };

    let req: Partial<Request> = {
      body: requestBody
    };

   let res: Partial<Response> = {
      json: sinon.stub(),
      status: sinon.stub().returnsThis(),
      send: sinon.stub()
   };

    let next: Partial<NextFunction> = {};

    const floor = Floor.create({
      floorNumber: 3,
      length: 50,
      width: 50,
      buildingCode: "EDB",
      description: "description"
    }, id).getValue();

    const floor2 = Floor.create({
      floorNumber: 3,
      length: 50,
      width: 50,
      buildingCode: "EDBA",
      description: "description"
    }, id2).getValue();

    (floorRepo.findByDomainId as sinon.SinonStub).withArgs(id.toString()).resolves(null);
    (floorRepo.findByDomainId as sinon.SinonStub).withArgs(id2.toString()).resolves(floor2);

    await passageController.createPassage(req as Request, res as Response, next as NextFunction);

    sinon.assert.calledOnce(res.status as sinon.SinonStub);
    sinon.assert.calledWith(res.status as sinon.SinonStub, 400);


});

it ("should not pass while missing a floor id", async function() {

  const id = new UniqueEntityID("212323");
  const id2 = new UniqueEntityID("212323555");

  let requestBody = {
    "floorAId": undefined,
    "floorBId": id2.toString(),
  };

  let req: Partial<Request> = {
    body: requestBody
  };

  let res: Partial<Response> = {
    json: sinon.stub(),
    status: sinon.stub().returnsThis(),
    send: sinon.stub()
  };

  let next: Partial<NextFunction> = {};

  const floor = Floor.create({
    floorNumber: 3,
    length: 50,
    width: 50,
    buildingCode: "EDB",
    description: "description"
  }, id).getValue();

  const floor2 = Floor.create({
    floorNumber: 3,
    length: 50,
    width: 50,
    buildingCode: "EDBA",
    description: "description"
  }, id2).getValue();

  (floorRepo.findByDomainId as sinon.SinonStub).withArgs(undefined).resolves(floor);
  (floorRepo.findByDomainId as sinon.SinonStub).withArgs(id2.toString()).resolves(floor2);

  await passageController.createPassage(req as Request, res as Response, next as NextFunction);

  sinon.assert.calledOnce(res.status as sinon.SinonStub);
  sinon.assert.calledWith(res.status as sinon.SinonStub, 400);

});

it ("should edit a valid passage using repo stub results", async function() {

    const id = new UniqueEntityID("212323");
    const id2 = new UniqueEntityID("212323555");

    let requestBody = {
      "floorAId": id.toString(),
      "floorBId": id2.toString(),
    };

    let req: Partial<Request> = {
      body: requestBody,
      params: {passageId: "212323"}
    };

    let res: Partial<Response> = {
      json: sinon.stub(),
      status: sinon.stub().returnsThis(),
      send: sinon.stub()
    };

    let next: Partial<NextFunction> = {};

  const floor = Floor.create({
    floorNumber: 3,
    length: 50,
    width: 50,
    buildingCode: "EDB",
    description: "description"
  }, id).getValue();

  const floor2 = Floor.create({
    floorNumber: 3,
    length: 50,
    width: 50,
    buildingCode: "EDG",
    description: "description"
  }, id2).getValue();


  const passage = Passage.create({
      floorAId: id.toString(),
      floorBId: id2.toString()
    },id).getValue();


  (passageRepo.findById as sinon.SinonStub).withArgs(id.toString()).resolves(passage);
  (floorRepo.findByDomainId as sinon.SinonStub).withArgs(id.toString()).resolves(floor);
  (floorRepo.findByDomainId as sinon.SinonStub).withArgs(id2.toString()).resolves(floor2);

    await passageController.editPassage(req as Request, res as Response, next as NextFunction);

    sinon.assert.calledOnce(res.status as sinon.SinonStub);
    sinon.assert.calledWith(res.status as sinon.SinonStub, 200);

});

it ("should return 400 while editing a passage with invalid id", async function() {

      const id = new UniqueEntityID("212323");
      const id2 = new UniqueEntityID("212323555");

      let requestBody = {
        "floorAId": id.toString(),
        "floorBId": id2.toString(),
      };

      let req: Partial<Request> = {
        body: requestBody,
        params: {passageId: "212323"}
      };

      let res: Partial<Response> = {
        json: sinon.stub(),
        status: sinon.stub().returnsThis(),
        send: sinon.stub()
      };

      let next: Partial<NextFunction> = {};

    const floor = Floor.create({
      floorNumber: 3,
      length: 50,
      width: 50,
      buildingCode: "EDB",
      description: "description"
    }, id).getValue();

    const floor2 = Floor.create({
      floorNumber: 3,
      length: 50,
      width: 50,
      buildingCode: "EDG",
      description: "description"
    }, id2).getValue();

    const passage = Passage.create({
        floorAId: id.toString(),
        floorBId: id2.toString()
      },id).getValue();

    (passageRepo.findById as sinon.SinonStub).withArgs(id.toString()).resolves(null);
    (floorRepo.findByDomainId as sinon.SinonStub).withArgs(id.toString()).resolves(floor);
    (floorRepo.findByDomainId as sinon.SinonStub).withArgs(id2.toString()).resolves(floor2);

      await passageController.editPassage(req as Request, res as Response, next as NextFunction);

      sinon.assert.calledOnce(res.status as sinon.SinonStub);
      sinon.assert.calledWith(res.status as sinon.SinonStub, 400);

});

it ("should list passages between buildings while using repo stub results", async function() {

    const id = new UniqueEntityID("212323");
    const id2 = new UniqueEntityID("212323555");

    let req: Partial<Request> = {
      params: {buildingCodeA: "EDB", buildingCodeB: "EDG"}
    };

    let res: Partial<Response> = {
      json: sinon.stub(),
      status: sinon.stub().returnsThis(),
      send: sinon.stub()
    };

    let next: Partial<NextFunction> = {};

    const floor = Floor.create({
      floorNumber: 3,
      length: 50,
      width: 50,
      buildingCode: "EDB",
      description: "description"
    }, id).getValue();

    const floor2 = Floor.create({
      floorNumber: 3,
      length: 50,
      width: 50,
      buildingCode: "EDG",
      description: "description"
    }, id2).getValue();

    const passage = Passage.create({
      floorAId: id.toString(),
      floorBId: id2.toString()
    },id).getValue();

    (passageRepo.findAll as sinon.SinonStub).resolves([passage]);
    (floorRepo.findByDomainId as sinon.SinonStub).withArgs(id.toString()).resolves(floor);
    (floorRepo.findByDomainId as sinon.SinonStub).withArgs(id2.toString()).resolves(floor2);

    await passageController.listPassagesBetweenBuildings(req as Request, res as Response, next as NextFunction);

    sinon.assert.calledOnce(res.status as sinon.SinonStub);
    sinon.assert.calledWith(res.status as sinon.SinonStub, 200);

});

it("should return 404 while listing passages between buildings with same building code", async function() {

      const id = new UniqueEntityID("212323");
      const id2 = new UniqueEntityID("212323555");

      let req: Partial<Request> = {
        params: {buildingCodeA: "EDB", buildingCodeB: "EDB"}
      };

      let res: Partial<Response> = {
        json: sinon.stub(),
        status: sinon.stub().returnsThis(),
        send: sinon.stub()
      };

      let next: Partial<NextFunction> = {};

      const floor = Floor.create({
        floorNumber: 3,
        length: 50,
        width: 50,
        buildingCode: "EDB",
        description: "description"
      }, id).getValue();

      const floor2 = Floor.create({
        floorNumber: 3,
        length: 50,
        width: 50,
        buildingCode: "EDG",
        description: "description"
      }, id2).getValue();

      const passage = Passage.create({
        floorAId: id.toString(),
        floorBId: id2.toString()
      },id).getValue();

      (passageRepo.findAll as sinon.SinonStub).resolves([passage]);
      (floorRepo.findByDomainId as sinon.SinonStub).withArgs(id.toString()).resolves(floor);
      (floorRepo.findByDomainId as sinon.SinonStub).withArgs(id2.toString()).resolves(floor2);

      await passageController.listPassagesBetweenBuildings(req as Request, res as Response, next as NextFunction);

      sinon.assert.calledOnce(res.status as sinon.SinonStub);
      sinon.assert.calledWith(res.status as sinon.SinonStub, 404);

});

it ("should list floors with passages while using repo stub results", async function() {

      const id = new UniqueEntityID("212323");
      const id2 = new UniqueEntityID("212323555");

      let req: Partial<Request> = {
        params: {buildingCode: "EDB"}
      };

      let res: Partial<Response> = {
        json: sinon.stub(),
        status: sinon.stub().returnsThis(),
        send: sinon.stub()
      };

      let next: Partial<NextFunction> = {};

      const floor = Floor.create({
        floorNumber: 3,
        length: 50,
        width: 50,
        buildingCode: "EDB",
        description: "description"
      }, id).getValue();

      const floor2 = Floor.create({
        floorNumber: 3,
        length: 50,
        width: 50,
        buildingCode: "EDG",
        description: "description"
      }, id2).getValue();

      const passage = Passage.create({
        floorAId: id.toString(),
        floorBId: id2.toString()
      },id).getValue();

      (passageRepo.findAll as sinon.SinonStub).resolves([passage]);
      (floorRepo.findByDomainId as sinon.SinonStub).withArgs(id.toString()).resolves(floor);
      (floorRepo.findByDomainId as sinon.SinonStub).withArgs(id2.toString()).resolves(floor2);

      await passageController.listFloorsWithPassages(req as Request, res as Response, next as NextFunction);

      sinon.assert.calledOnce(res.status as sinon.SinonStub);
      sinon.assert.calledWith(res.status as sinon.SinonStub, 200);

});

it ("should return 404 while listing floors with passages with invalid building code", async function() {

          const id = new UniqueEntityID("212323");
          const id2 = new UniqueEntityID("212323555");

          let req: Partial<Request> = {
            params: {buildingCode: "EDB"}
          };

          let res: Partial<Response> = {
            json: sinon.stub(),
            status: sinon.stub().returnsThis(),
            send: sinon.stub()
          };

          let next: Partial<NextFunction> = {};

          const floor = Floor.create({
            floorNumber: 3,
            length: 50,
            width: 50,
            buildingCode: "EDA",
            description: "description"
          }, id).getValue();

          const floor2 = Floor.create({
            floorNumber: 3,
            length: 50,
            width: 50,
            buildingCode: "EDG",
            description: "description"
          }, id2).getValue();

          const passage = Passage.create({
            floorAId: id.toString(),
            floorBId: id2.toString()
          },id).getValue();


          (floorRepo.findByDomainId as sinon.SinonStub).withArgs(id.toString()).rejects("Error");
          (floorRepo.findByDomainId as sinon.SinonStub).withArgs(id2.toString()).resolves(floor2);

          await passageController.listFloorsWithPassages(req as Request, res as Response, next as NextFunction);

          sinon.assert.calledOnce(res.status as sinon.SinonStub);
          sinon.assert.calledWith(res.status as sinon.SinonStub, 404);

});


});
