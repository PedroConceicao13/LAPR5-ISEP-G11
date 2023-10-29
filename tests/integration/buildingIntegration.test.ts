import IFloorRepo from "../../src/services/IRepos/IFloorRepo";
import IBuildingRepo from "../../src/services/IRepos/IBuildingRepo";
import sinon from "sinon";
import FloorRepo from "../../src/repos/floorRepo";
import BuildingRepo from "../../src/repos/buildingRepo";
import IBuildingService from "../../src/services/IServices/IBuildingService";
import BuildingController from "../../src/controllers/buildingController";
import BuildingService from "../../src/services/buildingService";
import IBuildingDTO from "../../src/dto/IBuildingDTO";
import { Result } from "../../src/core/logic/Result";
import { Request, Response } from "express";
import { anything } from "ts-mockito";
import any = jasmine.any;
import { Building } from "../../src/domain/building";


describe("Building Test Integration Test", function() {

  let floorRepo: IFloorRepo;
  let buildingRepo: IBuildingRepo;
  let buildingService: IBuildingService;
  let buildingController: BuildingController;

  beforeEach(function() {
    floorRepo = sinon.createStubInstance(FloorRepo);
    buildingRepo = sinon.createStubInstance(BuildingRepo);
    buildingService = new BuildingService(buildingRepo as any, floorRepo as any);
    buildingController = new BuildingController(buildingService as any);
  });

  it("should create a valid building using BuildingController and BuildingService", async function() {
    // Configuração
    const buildingDTO = {
      buildingCode: "EDB",
      name: "Building B",
      maxLength: 100,
      maxWidth: 100,
      description: "description"
    };

    let req: Partial<Request> = {
      body: buildingDTO
    };

    let res: Partial<Response> = {
      json: sinon.stub(),
      status: sinon.stub().returnsThis(),
      send: sinon.stub()
    };

    // Execução
    (buildingRepo.findByCode as sinon.SinonStub).withArgs(buildingDTO.buildingCode).resolves(Result.ok<IBuildingDTO>(buildingDTO))  ;
    await buildingController.createBuilding(req as Request, res as Response, ()=> {});


    // Verificação
    sinon.assert.calledOnce(res.status as sinon.SinonStub);
    sinon.assert.calledWith(res.status as sinon.SinonStub, 201);

  });

  it("should not create a building with invalid buildingCode", async function() {
    // Configuração
    const buildingDTO = {
      buildingCode: "EDB@",
      name: "Building B",
      maxLength: 100,
      maxWidth: 100,
      description: "description"
    };

    let req: Partial<Request> = {
      body: buildingDTO
    };

    let res: Partial<Response> = {
      json: sinon.stub(),
      status: sinon.stub().returnsThis(),
      send: sinon.stub()
    };

    // Execução
    (buildingRepo.findByCode as sinon.SinonStub).withArgs(buildingDTO.buildingCode).resolves(null);

    await buildingController.createBuilding(req as Request, res as Response, ()=> {});

    // Verificação
    sinon.assert.calledOnce(res.status as sinon.SinonStub);
    sinon.assert.calledWith(res.status as sinon.SinonStub, 404);
  });

  it("should not create a building with invalid name", async function() {
    // Configuração
    const buildingDTO = {
      buildingCode: "EDB",
      name: "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
      maxLength: 100,
      maxWidth: 100,
      description: "description"
    };

    let req: Partial<Request> = {
      body: buildingDTO
    };

    let res: Partial<Response> = {
      json: sinon.stub(),
      status: sinon.stub().returnsThis(),
      send: sinon.stub()
    };

    // Execução
    (buildingRepo.findByCode as sinon.SinonStub).withArgs(buildingDTO.buildingCode).resolves(null);

    await buildingController.createBuilding(req as Request, res as Response, () => {
    });

    // Verificação
    sinon.assert.calledOnce(res.status as sinon.SinonStub);
    sinon.assert.calledWith(res.status as sinon.SinonStub, 404);

  });

  it("should not create a building with invalid description", async function() {
    // Configuração
    const buildingDTO = {
      buildingCode: "EDB",
      name: "Building B",
      maxLength: 100,
      maxWidth: 100,
      description: "The college building is a grand structure, standing tall amidst the greenery of the campus. Its red brick facade, punctuated by large windows, exudes an air of academic gravitas. As you enter, you’re greeted by a spacious lobby, with a reception desk to one side and comfortable seating areas to the other."
    };

    let req: Partial<Request> = {
      body: buildingDTO
    };

    let res: Partial<Response> = {
      json: sinon.stub(),
      status: sinon.stub().returnsThis(),
      send: sinon.stub()
    };

    // Execução
    (buildingRepo.findByCode as sinon.SinonStub).withArgs(buildingDTO.buildingCode).resolves(null);

    await buildingController.createBuilding(req as Request, res as Response, ()=> {});

    // Verificação
    sinon.assert.calledOnce(res.status as sinon.SinonStub);
    sinon.assert.calledWith(res.status as sinon.SinonStub, 404);
  });

  it("should get all buildings using BuildingController and BuildingService", async function() {
    // Configuração
    const buildingDTO = {
      buildingCode: "EDB",
      name: "Building B",
      maxLength: 100,
      maxWidth: 100,
      description: "description"
    };

    let req: Partial<Request> = {

    };

    let res: Partial<Response> = {
      json: sinon.stub(),
      status: sinon.stub().returnsThis(),
      send: sinon.stub()
    };

    const building = Building.create(buildingDTO);

    // Execução
    (buildingRepo.findAll as sinon.SinonStub).resolves(Promise.resolve([building.getValue()]));
    await buildingController.getBuildings(req as Request, res as Response, ()=> {});

    // Verificação
    sinon.assert.calledOnce(res.status as sinon.SinonStub);
    sinon.assert.calledWith(res.status as sinon.SinonStub, 200);
  });


  it("should edit a valid building using BuildingController and BuildingService", async function() {
    // Configuração

    const buildingDTO = {
      buildingCode: "EDB",
      name: "Building B",
      maxLength: 100,
      maxWidth: 100,
      description: "description"
    };

    let req: Partial<Request> = {
      params : { buildingCode: "EDB" },
      body: buildingDTO
    };

    let res: Partial<Response> = {
      json: sinon.stub(),
      status: sinon.stub().returnsThis(),
      send: sinon.stub()
    };

    const bui = Building.create(buildingDTO).getValue();

    // Execução
    (buildingRepo.findByCode as sinon.SinonStub).withArgs(buildingDTO.buildingCode).resolves(bui);
     await buildingController.editBuilding(req as Request, res as Response, ()=> {});

    // Verificação
    sinon.assert.calledOnce(res.status as sinon.SinonStub);
    sinon.assert.calledWith(res.status as sinon.SinonStub, 200);

  });

});
