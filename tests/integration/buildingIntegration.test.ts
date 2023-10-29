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
import { Building } from "../../src/domain/building";
import { expect } from "chai";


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
    sinon.assert.calledWith(res.status as sinon.SinonStub, 400);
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
    sinon.assert.calledWith(res.status as sinon.SinonStub, 400);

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
    sinon.assert.calledWith(res.status as sinon.SinonStub, 400);
  });

  it("should hanlde the error when creating a building", async function() {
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

    (buildingRepo.findByCode as sinon.SinonStub).withArgs(buildingDTO.buildingCode).resolves(null);
    (buildingRepo.save as sinon.SinonStub).throwsException("Error");

    try{
      // Act
      await buildingController.createBuilding(req as Request, res as Response, ()=> {});
    }
    catch(e){
      // Assert
      expect(e).to.be.instanceof(Error);
    }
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

  it("should not get all buildings when there is no building", async function() {
    // Configuração
    let req: Partial<Request> = {

    };

    let res: Partial<Response> = {
      json: sinon.stub(),
      status: sinon.stub().returnsThis(),
      send: sinon.stub()
    };
    // Execução
    (buildingRepo.findAll as sinon.SinonStub).resolves(Promise.resolve([]));
    await buildingController.getBuildings(req as Request, res as Response, ()=> {});

    // Verificação
    sinon.assert.calledOnce(res.status as sinon.SinonStub);
    sinon.assert.calledWith(res.status as sinon.SinonStub, 404);
  });

  it("should handle the error on get all buildings", async function() {
    // Configuração
    let req: Partial<Request> = {

    };

    let res: Partial<Response> = {
      json: sinon.stub(),
      status: sinon.stub().returnsThis(),
      send: sinon.stub()
    };
    // Execução
    (buildingRepo.findAll as sinon.SinonStub).throwsException("Error");
    try{
      // Act
      await buildingController.getBuildings(req as Request, res as Response, ()=> {});
    }
    catch(e){
      // Assert
      expect(e).to.be.instanceof(Error);
    }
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

  it("should not edit a building when there is no building", async function() {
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
    // Execução
    (buildingRepo.findByCode as sinon.SinonStub).resolves(null);
    await buildingController.editBuilding(req as Request, res as Response, ()=> {});

    // Verificação
    sinon.assert.calledOnce(res.status as sinon.SinonStub);
    sinon.assert.calledWith(res.status as sinon.SinonStub, 400);
  });

  it("should not edit a building when save fails", async function() {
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
    (buildingRepo.findByCode as sinon.SinonStub).resolves(bui);
    (buildingRepo.save as sinon.SinonStub).resolves(null);
    await buildingController.editBuilding(req as Request, res as Response, ()=> {});

    // Verificação
    sinon.assert.calledOnce(res.status as sinon.SinonStub);
    sinon.assert.calledWith(res.status as sinon.SinonStub, 400);
  });

  it("should handle the error on edit a building", async function() {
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
    // Execução
    (buildingRepo.findByCode as sinon.SinonStub).throwsException("Error");
    try{
      // Act
      await buildingController.editBuilding(req as Request, res as Response, ()=> {});
    }
    catch(e){
      // Assert
      expect(e).to.be.instanceof(Error);
    }
  });

  it("should list buildings with min and max floors using BuildingController and BuildingService", async function() {
    // Configuração
    let req: Partial<Request> = {
      params: {
        min: "1",
        max: "5"
      }
    };

    let res: Partial<Response> = {
      json: sinon.stub(),
      status: sinon.stub().returnsThis(),
      send: sinon.stub()
    }

    const buildingDTOs: IBuildingDTO[] = [
      {
        buildingCode: "B123",
        name: "Building 123",
        maxLength: 100,
        maxWidth: 100,
        description: "A large building"
      },
      {
        buildingCode: "B456",
        name: "Building 456",
        maxLength: 200,
        maxWidth: 200,
        description: "An even larger building"
      }
    ];

    const buildings = buildingDTOs.map(dto => Building.create(dto).getValue());

    (buildingRepo.findAll as sinon.SinonStub).resolves(buildings);

    const floors = [{buildingCode: "B123", floorNumber: 1}, {buildingCode: "B123", floorNumber: 2}, {buildingCode: "B123", floorNumber: 3}, {buildingCode: "B123", floorNumber: 4}, {buildingCode: "B123", floorNumber: 5}];
    (floorRepo.findAll as sinon.SinonStub).resolves(floors);

    // Execução - Listagem dos Edifícios
    await buildingController.listBuildingsWithMinAndMaxFloors(req as Request, res as Response, ()=> {});

    // Verificação - Listagem dos Edifícios
    sinon.assert.calledOnce(res.status as sinon.SinonStub);
    sinon.assert.calledWith(res.status as sinon.SinonStub, 200);
  });

  it("should not list buildings with min and max floors when there is no building", async function() {
    // Configuração
    let req: Partial<Request> = {
      params: {
        min: "1",
        max: "5"
      }
    };

    let res: Partial<Response> = {
      json: sinon.stub(),
      status: sinon.stub().returnsThis(),
      send: sinon.stub()
    };

    (buildingRepo.findAll as sinon.SinonStub).resolves(null);

    // Execução - Listagem dos Edifícios
    await buildingController.listBuildingsWithMinAndMaxFloors(req as Request, res as Response, ()=> {});

    // Verificação - Listagem dos Edifícios
    sinon.assert.calledOnce(res.status as sinon.SinonStub);
    sinon.assert.calledWith(res.status as sinon.SinonStub, 404);
  });

  it("should not list buildings with min and max floors when there is no floor", async function() {
    // Configuração
    let req: Partial<Request> = {
      params: {
        min: "1",
        max: "5"
      }
    };

    let res: Partial<Response> = {
      json: sinon.stub(),
      status: sinon.stub().returnsThis(),
      send: sinon.stub()
    };

    const buildingDTOs: IBuildingDTO[] = [
      {
        buildingCode: "B123",
        name: "Building 123",
        maxLength: 100,
        maxWidth: 100,
        description: "A large building"
      },
      {
        buildingCode: "B456",
        name: "Building 456",
        maxLength: 200,
        maxWidth: 200,
        description: "An even larger building"
      }
    ];

    const buildings = buildingDTOs.map(dto => Building.create(dto).getValue());

    (buildingRepo.findAll as sinon.SinonStub).resolves(buildings);

    (floorRepo.findAll as sinon.SinonStub).resolves(null);

    // Execução - Listagem dos Edifícios
    await buildingController.listBuildingsWithMinAndMaxFloors(req as Request, res as Response, ()=> {});

    // Verificação - Listagem dos Edifícios
    sinon.assert.calledOnce(res.status as sinon.SinonStub);
    sinon.assert.calledWith(res.status as sinon.SinonStub, 404);
  });

  it("should handle the error on list buildings with min and max floors", async function() {
    // Configuração
    let req: Partial<Request> = {
      params: {
        min: "1",
        max: "5"
      }
    };

    let res: Partial<Response> = {
      json: sinon.stub(),
      status: sinon.stub().returnsThis(),
      send: sinon.stub()
    };

    (buildingRepo.findAll as sinon.SinonStub).throwsException("Error");

    try{
      // Act
      await buildingController.listBuildingsWithMinAndMaxFloors(req as Request, res as Response, ()=> {});
    }
    catch(e){
      // Assert
      expect(e).to.be.instanceof(Error);
    }
  });
});
