import { anything, instance, mock, verify, when } from "ts-mockito";
import { Building } from "../../../src/domain/building/building";
import IBuildingRepo from "../../../src/services/IRepos/IBuildingRepo";
import IFloorRepo from "../../../src/services/IRepos/IFloorRepo";
import IBuildingService from "../../../src/services/IServices/IBuildingService";
import BuildingService from "../../../src/services/buildingService";
import { expect } from "chai";
import { Floor } from "../../../src/domain/floor";
import { Result } from "../../../src/core/logic/Result";
import { once } from "lodash";


describe("BuildingService", function() {

  let BuildingRepo: IBuildingRepo;
  let FloorRepo: IFloorRepo;
  let buildingService: IBuildingService;

  beforeEach(function() {
    BuildingRepo = mock<IBuildingRepo>();
    FloorRepo = mock<IFloorRepo>();
    buildingService = new BuildingService(instance(BuildingRepo), instance(FloorRepo));
  });

  afterEach(function() {
  });

  it("should create a valid building", async function() {
    const buildingDTO = {
      buildingCode: "EDB",
      name: "Building B",
      maxLength: 100,
      maxWidth: 100,
      description: "description"
    };

    const result = await buildingService.createBuilding(buildingDTO);


    expect(result.isSuccess).to.be.true;
  });

  it("should return an error when building creation fails", async function() {
    const buildingDTO = {
      buildingCode: "EDB",
      name: "",
      maxLength: 100,
      maxWidth: 100,
      description: "description"
    };

    const result = await buildingService.createBuilding(buildingDTO);

    expect(result.isFailure).to.be.true;
  });

  it("should handle the errors during creation building", async function() {
    const buildingDTO = {
      buildingCode: "EDB",
      name: "Building B",
      maxLength: 100,
      maxWidth: 100,
      description: "description"
    };

    when(BuildingRepo.save(anything())).thenThrow(new Error("Error"));
    try {
      await buildingService.createBuilding(buildingDTO);
    } catch (error) {
      expect(error.message).to.equal("Error");
    }
  });

  it("should return all buildings", async function() {
    const buildings = [Building.create({
      buildingCode: "EDB",
      name: "Building B",
      maxLength: 100,
      maxWidth: 100,
      description: "description"
    }).getValue()];
    when(BuildingRepo.findAll()).thenReturn(Promise.resolve(buildings));
    const result = await buildingService.getBuildings();
    expect(result.isSuccess).to.be.true;
    verify(BuildingRepo.findAll()).once();
  });

  it("should handle the errors during getBuildings", async function() {
    when(BuildingRepo.findAll()).thenThrow(new Error("Error"));
    try {
      await buildingService.getBuildings();
    } catch (error) {
      expect(error.message).to.equal("Error");
    }
  });

  it("should return an error when no buildings are found", async function() {
    when(BuildingRepo.findAll()).thenReturn(Promise.resolve([]));

    const result = await buildingService.getBuildings();

    expect(result.isFailure).to.be.true;
    verify(BuildingRepo.findAll()).once();

  });

  it("should edit a valid building", async function() {
    const buildingCode = "EDB";
    const buildingDTO = {
      buildingCode: "EDB",
      name: "Building B",
      maxLength: 100,
      maxWidth: 100,
      description: "description"
    };
    const building = Building.create({
      buildingCode: "EDB",
      name: "Building B",
      maxLength: 100,
      maxWidth: 100,
      description: "description"
    }).getValue();
    when(BuildingRepo.findByCode(buildingCode)).thenReturn(Promise.resolve(building));
    when(BuildingRepo.save(building)).thenReturn(Promise.resolve(building));
    const result = await buildingService.editBuilding(buildingCode, buildingDTO);
    expect(result.isSuccess).to.be.true;
    verify(BuildingRepo.findByCode(buildingCode)).once();
    verify(BuildingRepo.save(building)).once();
  });

  it("should return an error when saving edited building fails", async function() {
    const buildingCode = "EDB";
    const buildingDTO = {
      buildingCode: "EDB",
      name: "Building B",
      maxLength: 100,
      maxWidth: 100,
      description: "description"
    };

    const building = Building.create(buildingDTO).getValue();

    when(BuildingRepo.findByCode(buildingCode)).thenReturn(Promise.resolve(building));
    when(BuildingRepo.save(building)).thenReturn(null);

    const result = await buildingService.editBuilding(buildingCode, buildingDTO);

    expect(result.isFailure).to.be.true;
    expect(result.error).to.equal("Error saving the changes");
    verify(BuildingRepo.findByCode(buildingCode)).once();
    verify(BuildingRepo.save(building)).once();
  });

  it("should hanlde the errors during editBuilding", async function() {
    const buildingCode = "EDB";
    const buildingDTO = {
      buildingCode: "EDB",
      name: "Building B",
      maxLength: 100,
      maxWidth: 100,
      description: "description"
    };
    when(BuildingRepo.findByCode(buildingCode)).thenThrow(new Error("Error"));
    try {
      await buildingService.editBuilding(buildingCode, buildingDTO);
    } catch (error) {
      expect(error.message).to.equal("Error");
    }
  });

  it("should fail when building is not found", async function() {
    const buildingCode = "EDB";
    const buildingDTO = {
      buildingCode: "EDB",
      name: "Building B",
      maxLength: 100,
      maxWidth: 100,
      description: "description"
    };
    when(BuildingRepo.findByCode(buildingCode)).thenReturn(Promise.resolve(null));
    const result = await buildingService.editBuilding(buildingCode, buildingDTO);
    expect(result.isFailure).to.be.true;
    verify(BuildingRepo.findByCode(buildingCode)).once();
  });

  it("should return buildings with floor count within the specified range", async function() {
    const minFloors = 1;
    const maxFloors = 3;
    const buildings = [
      Building.create({
        buildingCode: "EDB",
        name: "Building B",
        maxLength: 100,
        maxWidth: 100,
        description: "description"
      }).getValue(),
      Building.create({
        buildingCode: "EDC",
        name: "Building C",
        maxLength: 100,
        maxWidth: 100,
        description: "description"
      }).getValue()
    ];
    const floors = [
      Floor.create({
        floorNumber: 1,
        length: 50,
        width: 50,
        buildingCode: "EDB",
        description: "description"
      }).getValue(),
      Floor.create({
        floorNumber: 2,
        length: 50,
        width: 50,
        buildingCode: "EDB",
        description: "description"
      }).getValue(),
      Floor.create({
        floorNumber: 3,
        length: 50,
        width: 50,
        buildingCode: "EDC",
        description: "description"
      }).getValue()
    ];

    when(BuildingRepo.findAll()).thenReturn(Promise.resolve(buildings));
    when(FloorRepo.findAll()).thenReturn(Promise.resolve(floors));

    const result = await buildingService.listBuildingsWithMinAndMaxFloors(minFloors, maxFloors);

    expect(result.isSuccess).to.be.true;

    const buildingsDTO = result.getValue();

    expect(buildingsDTO.length).to.equal(2);

    verify(BuildingRepo.findAll()).once();
    verify(FloorRepo.findAll()).once();
  });

  it("should return an error when there are no buildings with floor count within the specified range", async function() {
    const minFloors = 1;
    const maxFloors = 3;
    const buildings = [
      Building.create({
        buildingCode: "EDB",
        name: "Building B",
        maxLength: 100,
        maxWidth: 100,
        description: "description"
      }).getValue(),
      Building.create({
        buildingCode: "EDC",
        name: "Building C",
        maxLength: 100,
        maxWidth: 100,
        description: "description"
      }).getValue()
    ];
    const floors = [
      Floor.create({
        floorNumber: 1,
        length: 50,
        width: 50,
        buildingCode: "123",
        description: "description"
      }).getValue(),
      Floor.create({
        floorNumber: 2,
        length: 50,
        width: 50,
        buildingCode: "123",
        description: "description"
      }).getValue(),
      Floor.create({
        floorNumber: 3,
        length: 50,
        width: 50,
        buildingCode: "123",
        description: "description"
      }).getValue()
    ];

    when(BuildingRepo.findAll()).thenReturn(null);
    when(FloorRepo.findAll()).thenReturn(Promise.resolve(floors));

    const result = await buildingService.listBuildingsWithMinAndMaxFloors(minFloors, maxFloors);

    expect(result.isFailure).to.be.true;

    verify(BuildingRepo.findAll()).once();
    verify(FloorRepo.findAll()).once();
  });

  it("should return an error when there are no floors in buildings", async function() {
    const minFloors = 1;
    const maxFloors = 3;
    const buildings = [
      Building.create({
        buildingCode: "EDB",
        name: "Building B",
        maxLength: 100,
        maxWidth: 100,
        description: "description"
      }).getValue(),
      Building.create({
        buildingCode: "EDC",
        name: "Building C",
        maxLength: 100,
        maxWidth: 100,
        description: "description"
      }).getValue()
    ];
    const floors = [];

    when(BuildingRepo.findAll()).thenReturn(Promise.resolve(buildings));
    when(FloorRepo.findAll()).thenReturn(null);

    const result = await buildingService.listBuildingsWithMinAndMaxFloors(minFloors, maxFloors);

    expect(result.isFailure).to.be.true;


    verify(FloorRepo.findAll()).once();
  });

  it("should handle the errors during list buildings with min and max floors", async function() {
    const minFloors = 1;
    const maxFloors = 3;
    const buildings = [
      Building.create({
        buildingCode: "EDB",
        name: "Building B",
        maxLength: 100,
        maxWidth: 100,
        description: "description"
      }).getValue(),
      Building.create({
        buildingCode: "EDC",
        name: "Building C",
        maxLength: 100,
        maxWidth: 100,
        description: "description"
      }).getValue()
    ];
    const floors = [
      Floor.create({
        floorNumber: 1,
        length: 50,
        width: 50,
        buildingCode: "123",
        description: "description"
      }).getValue(),
      Floor.create({
        floorNumber: 2,
        length: 50,
        width: 50,
        buildingCode: "123",
        description: "description"
      }).getValue(),
      Floor.create({
        floorNumber: 3,
        length: 50,
        width: 50,
        buildingCode: "123",
        description: "description"
      }).getValue()
    ];

    when(BuildingRepo.findAll()).thenThrow(new Error("Error"));
    when(FloorRepo.findAll()).thenThrow(new Error("Error"));

    try {
      await buildingService.listBuildingsWithMinAndMaxFloors(minFloors, maxFloors);
    } catch (e) {
      expect(e.message).to.equal('Error');
    }
  });
});
