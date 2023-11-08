import sinonChai from "sinon-chai";
import IBuildingService from "../../../src/services/IServices/IBuildingService";
import BuildingController from "../../../src/controllers/buildingController";
import BuildingService from "../../../src/services/buildingService";
import sinon from "sinon";
import chai from "chai";
import { Request, Response } from "express";
import IBuildingDTO from "../../../src/dto/IBuildingDTO";
import { Building } from "../../../src/domain/building/building";
import { Result } from "../../../src/core/logic/Result";
import { expect } from "chai";


chai.use(sinonChai);

describe("BuildingController", function() {

  let buildingService: IBuildingService;
  let buildingController: BuildingController;

  beforeEach(function() {
    buildingService = sinon.createStubInstance(BuildingService);
    buildingController = new BuildingController(buildingService as any);
  });

  it ("should create a valid building using buildingService stub results", async function() {

    let requestBody = {
      "buildingCode": "B123",
      "name":"name",
      "maxLength": 50,
      "maxWidth": 50,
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

    const buildingDTO: IBuildingDTO = {
      buildingCode: "B123",
      name: "Building 123",
      maxLength: 50,
      maxWidth: 50,
      description: "description"

    };

    const building = Building.create(buildingDTO).getValue();

    (buildingService.createBuilding as sinon.SinonStub).resolves(Result.ok<Building>(building));

    // Act
    await buildingController.createBuilding(req as Request, res as Response, ()=> {});

    // Assert
    sinon.assert.calledOnce(res.status as sinon.SinonStub);
    sinon.assert.calledWith(res.status as sinon.SinonStub, 201);
  });

  it ("should return 404 if the building is invalid", async function() {

    let requestBody = {
      "buildingCode": "B123",
      "name": "Building 123",
      "maxLength": 50,
      "maxWidth": 50,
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

    const buildingDTO: IBuildingDTO = {
      buildingCode: "B123",
      name: "Building 123",
      maxLength: 50,
      maxWidth: 50,
      description: "description"
    };

    const building = Building.create(buildingDTO).getValue();

    (buildingService.createBuilding as sinon.SinonStub).resolves(Result.fail<Building>(building));

    // Act
    await buildingController.createBuilding(req as Request, res as Response, ()=> {});

    // Assert
    sinon.assert.calledOnce(res.status as sinon.SinonStub);
    sinon.assert.calledWith(res.status as sinon.SinonStub, 400);
  });

  it ('should return an error if the buildingService throws an error', async function() {

    let requestBody = {
      "buildingCode": "B123",
      "name": "Building 123",
      "maxLength": 50,
      "maxWidth": 50,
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

    const buildingDTO: IBuildingDTO = {
      buildingCode: "B123",
      name: "Building",
      maxLength: 50,
      maxWidth: 50,
      description: "description"
    };

    const building = Building.create(buildingDTO).getValue();

    (buildingService.createBuilding as sinon.SinonStub).rejects(new Error("Error"));

    try{
      await buildingController.createBuilding(req as Request, res as Response, ()=> {});
    } catch (e) {
      // Assert
      expect(e).to.equal("Error");
    }
  });

  it ("should get all buildings using buildingService stub results", async function() {

    let req: Partial<Request> = {};

    let res: Partial<Response> = {
      json: sinon.stub(),
      status: sinon.stub().returnsThis(),
      send: sinon.stub()
    }

    const buildingDTOs: IBuildingDTO[] = [
      {
        buildingCode: "B123",
        name: "Building 123",
        maxLength: 50,
        maxWidth: 50,
        description: "description"
      },
      {
        buildingCode: "B456",
        name: "Building 456",
        maxLength: 50,
        maxWidth: 50,
        description: "description"
      }
    ];

    const buildings = buildingDTOs.map(dto => Building.create(dto).getValue());

    (buildingService.getBuildings as sinon.SinonStub).resolves(Result.ok<Building[]>(buildings));

    // Act
    await buildingController.getBuildings(req as Request, res as Response, ()=> {});

    // Assert
    sinon.assert.calledOnce(res.status as sinon.SinonStub);
    sinon.assert.calledWith(res.status as sinon.SinonStub, 200);
  });

  it ('should return an error if the buildingService throws an error in getBuildings', async function() {

    let requestBody = {
      "buildingCode": "B123",
      "name": "Building 123",
      "maxLength": 50,
      "maxWidth": 50,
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

    const buildingDTO: IBuildingDTO = {
      buildingCode: "B123",
      name: "Building",
      maxLength: 50,
      maxWidth: 50,
      description: "description"
    };

    const building = Building.create(buildingDTO).getValue();

    (buildingService.getBuildings as sinon.SinonStub).rejects(new Error("Error"));

    try{
      await buildingController.getBuildings(req as Request, res as Response, ()=> {});
    } catch (e) {
      // Assert
      expect(e).to.equal("Error");
    }
  });

  it ("should return 404 if the building is invalid in getBuildings", async function() {

      let requestBody = {
        "buildingCode": "B123",
        "name": "Building 123",
        "maxLength": 50,
        "maxWidth": 50,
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

      const buildingDTO: IBuildingDTO = {
        buildingCode: "B123",
        name: "Building",
        maxLength: 50,
        maxWidth: 50,
        description: "description"
      };

      const building = Building.create(buildingDTO).getValue();

      (buildingService.getBuildings as sinon.SinonStub).resolves(Result.fail<Building[]>(building));

      // Act
      await buildingController.getBuildings(req as Request, res as Response, ()=> {});

      // Assert
      sinon.assert.calledOnce(res.status as sinon.SinonStub);
      sinon.assert.calledWith(res.status as sinon.SinonStub, 404);
  });

  it ("should edit a valid building using buildingService stub results", async function() {

    let requestBody = {
      "buildingCode": "B123",
      "name": "Building 123",
      "maxLength": 50,
      "maxWidth": 50,
      "description": "description"
    };

    let req: Partial<Request> = {
      body: requestBody,
      params: {
        buildingCode: "B123"
      }
    };

    let res: Partial<Response> = {
      json: sinon.stub(),
      status: sinon.stub().returnsThis(),
      send: sinon.stub()
    }

    const buildingDTO: IBuildingDTO = {
      buildingCode: "B123",
      name: "Building 123",
      maxLength: 50,
      maxWidth: 50,
      description: "description"
    };

    const building = Building.create(buildingDTO).getValue();

    (buildingService.editBuilding as sinon.SinonStub).resolves(Result.ok<Building>(building));

    // Act
    await buildingController.editBuilding(req as Request, res as Response, ()=> {});

    // Assert
    sinon.assert.calledOnce(res.status as sinon.SinonStub);
    sinon.assert.calledWith(res.status as sinon.SinonStub, 200);
  });

  it ("should return 404 if the building is invalid in editBuilding", async function() {

      let requestBody = {
        "buildingCode": "B123",
        "name": "Building 123",
        "maxLength": 50,
        "maxWidth": 50,
        "description": "description"
      };

      let req: Partial<Request> = {
        body: requestBody,
        params: {
          buildingCode: "B123"
        }
      };

      let res: Partial<Response> = {
        json: sinon.stub(),
        status: sinon.stub().returnsThis(),
        send: sinon.stub()
      }

      const buildingDTO: IBuildingDTO = {
        buildingCode: "B123",
        name: "Building 123",
        maxLength: 50,
        maxWidth: 50,
        description: "description"
      };

      const building = Building.create(buildingDTO).getValue();

      (buildingService.editBuilding as sinon.SinonStub).resolves(Result.fail<Building>(building));

      // Act
      await buildingController.editBuilding(req as Request, res as Response, ()=> {});

      // Assert
      sinon.assert.calledOnce(res.status as sinon.SinonStub);
      sinon.assert.calledWith(res.status as sinon.SinonStub, 400);
  });

  it ('should return an error if the buildingService throws an error in editBuilding', async function() {

      let requestBody = {
        "buildingCode": "B123",
        "name": "Building 123",
        "maxLength": 50,
        "maxWidth": 50,
        "description": "description"
      };

      let req: Partial<Request> = {
        body: requestBody,
        params: {
          buildingCode: "B123"
        }
      };

      let res: Partial<Response> = {
        json: sinon.stub(),
        status: sinon.stub().returnsThis(),
        send: sinon.stub()
      }

      const buildingDTO: IBuildingDTO = {
        buildingCode: "B123",
        name: "Building 123",
        maxLength: 50,
        maxWidth: 50,
        description: "description"
      };

      const building = Building.create(buildingDTO).getValue();

      (buildingService.editBuilding as sinon.SinonStub).rejects(new Error("Error"));

      try{
        await buildingController.editBuilding(req as Request, res as Response, ()=> {});
      } catch (e) {
        // Assert
        expect(e).to.equal("Error");
      }
  });

  it ("should list buildings with min and max floors using buildingService stub results", async function() {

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
        maxLength: 50,
        maxWidth: 50,
        description: "description"

      },
      {
        buildingCode: "B456",
        name: "Building 456",
        maxLength: 50,
        maxWidth: 50,
        description: "description"

      }
    ];

    const buildings = buildingDTOs.map(dto => Building.create(dto).getValue());

    (buildingService.listBuildingsWithMinAndMaxFloors as sinon.SinonStub).resolves(Result.ok<Building[]>(buildings));

    // Act
    await buildingController.listBuildingsWithMinAndMaxFloors(req as Request, res as Response, ()=> {});

    // Assert
    sinon.assert.calledOnce(res.status as sinon.SinonStub);
    sinon.assert.calledWith(res.status as sinon.SinonStub, 200);
  });

  it ("should return 404 if the building is invalid in listBuildingsWithMinAndMaxFloors", async function() {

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
            maxLength: 50,
            maxWidth: 50,
            description: "description"

          },
          {
            buildingCode: "B456",
            name: "Building 456",
            maxLength: 50,
            maxWidth: 50,
            description: "description"

          }
        ];

        const buildings = buildingDTOs.map(dto => Building.create(dto).getValue());

        (buildingService.listBuildingsWithMinAndMaxFloors as sinon.SinonStub).resolves(Result.fail<Building[]>(buildings));

        // Act
        await buildingController.listBuildingsWithMinAndMaxFloors(req as Request, res as Response, ()=> {});

        // Assert
        sinon.assert.calledOnce(res.status as sinon.SinonStub);
        sinon.assert.calledWith(res.status as sinon.SinonStub, 404);
  });

  it ('should return an error if the buildingService throws an error in listBuildingsWithMinAndMaxFloors', async function() {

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
              maxLength: 50,
              maxWidth: 50,
              description: "description"

            },
            {
              buildingCode: "B456",
              name: "Building 456",
              maxLength: 50,
              maxWidth: 50,
              description: "description"

            }
          ];

          const buildings = buildingDTOs.map(dto => Building.create(dto).getValue());

          (buildingService.listBuildingsWithMinAndMaxFloors as sinon.SinonStub).rejects(new Error("Error"));

          try{
            await buildingController.listBuildingsWithMinAndMaxFloors(req as Request, res as Response, ()=> {});
          } catch (e) {
            // Assert
            expect(e).to.equal("Error");
          }
  });



});
