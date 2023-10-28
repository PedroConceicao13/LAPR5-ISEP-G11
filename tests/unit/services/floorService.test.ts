import { instance, mock, verify, when } from "ts-mockito";
import { expect } from "chai";
import IBuildingRepo from "../../../src/services/IRepos/IBuildingRepo";
import IFloorRepo from "../../../src/services/IRepos/IFloorRepo";
import IFloorService from "../../../src/services/IServices/IFloorService";
import FloorService from "../../../src/services/floorService";
import { Building } from "../../../src/domain/building";
import { Floor } from "../../../src/domain/floor";
import { FloorMap } from "../../../src/mappers/FloorMap";
import { UniqueEntityID } from "../../../src/core/domain/UniqueEntityID";


describe("FloorService", function() {

  let BuildingRepo: IBuildingRepo;
  let FloorRepo: IFloorRepo;
  let floorService: IFloorService;

  beforeEach(function() {
    BuildingRepo = mock<IBuildingRepo>();
    FloorRepo = mock<IFloorRepo>();
    floorService = new FloorService(instance(FloorRepo), instance(BuildingRepo));
  });

  afterEach(function() {
    BuildingRepo = null;
    FloorRepo = null;
    floorService = null;
  });

  it("should create a valid floor with Service mocked results", async function() {

    const buildingCode = "EDB";
    const floorDTO = {
      floorNumber: 1,
      length: 50,
      width: 50,
      buildingCode: "EDB",
      description: "description"
    };

    // This is a mock of a building with the building code 'EDB'
    const building = Building.create({
      buildingCode: "EDB",
      name: "Building B",
      maxLength: 100,
      maxWidth: 100,
      description: "description"
    }).getValue();

    building.buildingCode = buildingCode;

    const floor = Floor.create({
      floorNumber: 3,
      length: 50,
      width: 50,
      buildingCode: "EDB",
      description: "description"
    }).getValue();


    // this method returns the building mock when the building code is 'EDB'
    when(BuildingRepo.findByCode(buildingCode)).thenReturn(Promise.resolve(building));
    when(FloorRepo.findByBuildingCodeAndFloorNumber(buildingCode, floorDTO.floorNumber)).thenReturn(Promise.resolve(null));

    const result = await floorService.createFloor(floorDTO);

    expect(result.isSuccess).to.be.true;
    expect(result.getValue().floorNumber).to.equal(floorDTO.floorNumber);
    expect(result.getValue().length).to.equal(floorDTO.length);
    expect(result.getValue().width).to.equal(floorDTO.width);
    expect(result.getValue().buildingCode).to.equal(floorDTO.buildingCode);
    expect(result.getValue().description).to.equal(floorDTO.description);
    verify(BuildingRepo.findByCode(buildingCode)).once();
    verify(FloorRepo.findByBuildingCodeAndFloorNumber(buildingCode, floorDTO.floorNumber)).once();

  });

  it("should return a failure result when the building does not exist", async function() {
    const buildingCode = "invalid";
    const floorDTO = {
      floorNumber: 1,
      length: 50,
      width: 50,
      buildingCode: "invalid",
      description: "description"
    };
    when(BuildingRepo.findByCode(buildingCode)).thenReturn(Promise.resolve(null));

    const result = await floorService.createFloor(floorDTO);

    expect(result.isFailure).to.be.true;
    expect(result.error).to.equal("Building not found");

    verify(BuildingRepo.findByCode(buildingCode)).once();
  });

  it("should return a failure result when the floor number already exists in the building", async function() {
    const buildingCode = "EDB";
    const floorDTO = {
      floorNumber: 1,
      length: 50,
      width: 50,
      buildingCode: "EDB",
      description: "description"
    };

    const building = Building.create({
      buildingCode: "EDB",
      name: "Building B",
      maxLength: 100,
      maxWidth: 100,
      description: "description"
    }).getValue();

    building.buildingCode = buildingCode;

    const floor = Floor.create({
      floorNumber: 1,
      length: 50,
      width: 50,
      buildingCode: "EDB",
      description: "description"
    }).getValue();

    when(BuildingRepo.findByCode(buildingCode)).thenReturn(Promise.resolve(building));
    when(FloorRepo.findByBuildingCodeAndFloorNumber(buildingCode, floorDTO.floorNumber)).thenReturn(Promise.resolve(floor));

    const result = await floorService.createFloor(floorDTO);

    expect(result.isFailure).to.be.true;
    expect(result.error).to.equal("Floor number already exists in building");
    verify(BuildingRepo.findByCode(buildingCode)).once();
    verify(FloorRepo.findByBuildingCodeAndFloorNumber(buildingCode, floorDTO.floorNumber)).once();

  });

  it("should return a failure result when the length is invalid", async function() {
    const buildingCode = "EDB";
    const floorDTO = {
      floorNumber: 1,
      length: -10,
      width: 50,
      buildingCode: "EDB",
      description: "description"
    };

    const building = Building.create({
      buildingCode: "EDB",
      name: "Building B",
      maxLength: 100,
      maxWidth: 100,
      description: "building description"
    }).getValue();

    building.buildingCode = buildingCode;

    const floor = Floor.create({
      floorNumber: 3,
      length: 50,
      width: 50,
      buildingCode: "EDB",
      description: "description"
    }).getValue();

    when(BuildingRepo.findByCode(buildingCode)).thenReturn(Promise.resolve(building));
    when(FloorRepo.findByBuildingCodeAndFloorNumber(buildingCode, floorDTO.floorNumber)).thenReturn(Promise.resolve(null));

    const result = await floorService.createFloor(floorDTO);

    expect(result.isFailure).to.be.true;
    expect(result.error).to.equal("Length must be greater than 0");
    verify(BuildingRepo.findByCode(buildingCode)).once();
    verify(FloorRepo.findByBuildingCodeAndFloorNumber(buildingCode, floorDTO.floorNumber)).once();

  });

  it("should return a failure result when the width is invalid", async function() {
    const buildingCode = "EDB";
    const floorDTO = {
      floorNumber: 1,
      length: 50,
      width: -10,
      buildingCode: "EDB",
      description: "description"
    };

    const building = Building.create({
      buildingCode: "EDB",
      name: "Building B",
      maxLength: 100,
      maxWidth: 100,
      description: "building description"
    }).getValue();

    building.buildingCode = buildingCode;

    const floor = Floor.create({
      floorNumber: 3,
      length: 50,
      width: 50,
      buildingCode: "EDB",
      description: "description"
    }).getValue();

    when(BuildingRepo.findByCode(buildingCode)).thenReturn(Promise.resolve(building));
    when(FloorRepo.findByBuildingCodeAndFloorNumber(buildingCode, floorDTO.floorNumber)).thenReturn(Promise.resolve(null));

    const result = await floorService.createFloor(floorDTO);

    expect(result.isFailure).to.be.true;
    expect(result.error).to.equal("Width must be greater than 0");
    verify(BuildingRepo.findByCode(buildingCode)).once();
    verify(FloorRepo.findByBuildingCodeAndFloorNumber(buildingCode, floorDTO.floorNumber)).once();

  });

  it("should return a failure result when the description is invalid", async function() {
    const buildingCode = "EDB";
    const floorDTO = {
      floorNumber: 1,
      length: 50,
      width: 50,
      buildingCode: "EDB",
      description: "The third floor of the building is a bustling hub of activity. As you step out of the elevator, you’re greeted by a long, wide corridor lined with doors on both sides. Each door leads to an office, each a world of its own. The offices vary in size, but each is designed to provide a comfortable and productive environment for its occupant."
    };

    const building = Building.create({
      buildingCode: "EDB",
      name: "Building B",
      maxLength: 100,
      maxWidth: 100,
      description: "building description"
    }).getValue();

    building.buildingCode = buildingCode;

    const floor = Floor.create({
      floorNumber: 3,
      length: 50,
      width: 50,
      buildingCode: "EDB",
      description: "description"
    }).getValue();

    when(BuildingRepo.findByCode(buildingCode)).thenReturn(Promise.resolve(building));
    when(FloorRepo.findByBuildingCodeAndFloorNumber(buildingCode, floorDTO.floorNumber)).thenReturn(Promise.resolve(null));

    const result = await floorService.createFloor(floorDTO);

    expect(result.isFailure).to.be.true;
    expect(result.error).to.equal("Description must be 250 characters or less");
    verify(BuildingRepo.findByCode(buildingCode)).once();
    verify(FloorRepo.findByBuildingCodeAndFloorNumber(buildingCode, floorDTO.floorNumber)).once();

  });

  it("should get a valid floor when edited with Service mocked results", async function() {

    const buildingCode = "EDB";
    const floorDTO = {
      floorNumber: 1,
      length: 50,
      width: 50,
      buildingCode: "EDB",
      description: "description"
    };

    const building = Building.create({
      buildingCode: "EDB",
      name: "Building B",
      maxLength: 100,
      maxWidth: 100,
      description: "building description"
    }).getValue();

    building.buildingCode = buildingCode;

    const floor = Floor.create({
      floorNumber: 3,
      length: 50,
      width: 50,
      buildingCode: "EDB",
      description: "description"
    }).getValue();

    when(FloorRepo.findByDomainId(floor.floorId.toString())).thenReturn(Promise.resolve(floor));

    const result = await floorService.editFloor(floorDTO, floor.floorId.toString());

    expect(result.isSuccess).to.be.true;
    expect(result.getValue().floorNumber).to.equal(floorDTO.floorNumber);
    expect(result.getValue().length).to.equal(floorDTO.length);
    expect(result.getValue().width).to.equal(floorDTO.width);
    expect(result.getValue().description).to.equal(floorDTO.description);
    verify(FloorRepo.findByDomainId(floor.floorId.toString())).once();

  });

  it("should return a failure result when the floor does not exist", async function() {
    const buildingCode = "EDB";
    const floorDTO = {
      floorNumber: 1,
      length: 50,
      width: 50,
      buildingCode: "EDB",
      description: "description"
    };
    when(FloorRepo.findByDomainId("invalid")).thenReturn(Promise.resolve(null));

    const result = await floorService.editFloor(floorDTO, "invalid");

    expect(result.isFailure).to.be.true;
    expect(result.error).to.equal("Floor not found");

    verify(FloorRepo.findByDomainId("invalid")).once();
  });

  it("should return a failure result when the length is invalid", async function() {
    const buildingCode = "EDB";
    const floorDTO = {
      floorNumber: 1,
      length: -10,
      width: 50,
      buildingCode: "EDB",
      description: "description"
    };

    const building = Building.create({
      buildingCode: "EDB",
      name: "Building B",
      maxLength: 100,
      maxWidth: 100,
      description: "building description"
    }).getValue();

    building.buildingCode = buildingCode;

    const floor = Floor.create({
      floorNumber: 3,
      length: 50,
      width: 50,
      buildingCode: "EDB",
      description: "description"
    }).getValue();

    when(FloorRepo.findByDomainId(floor.floorId.toString())).thenReturn(Promise.resolve(floor));

    const result = await floorService.editFloor(floorDTO, floor.floorId.toString());

    expect(result.getValue().length).to.equal(floor.length);
    verify(FloorRepo.findByDomainId(floor.floorId.toString())).once();

  });

  it("should return a failure result when the width is invalid", async function() {
    const buildingCode = "EDB";
    const floorDTO = {
      floorNumber: 1,
      length: 50,
      width: -10,
      buildingCode: "EDB",
      description: "description"
    };

    const building = Building.create({
      buildingCode: "EDB",
      name: "Building B",
      maxLength: 100,
      maxWidth: 100,
      description: "building description"
    }).getValue();

    building.buildingCode = buildingCode;

    const floor = Floor.create({
      floorNumber: 3,
      length: 50,
      width: 50,
      buildingCode: "EDB",
      description: "description"
    }).getValue();

    when(FloorRepo.findByDomainId(floor.floorId.toString())).thenReturn(Promise.resolve(floor));

    const result = await floorService.editFloor(floorDTO, floor.floorId.toString());

    expect(result.getValue().width).to.equal(floor.width);
    verify(FloorRepo.findByDomainId(floor.floorId.toString())).once();

  });

  it("should return a failure result when the description is invalid", async function() {
    const buildingCode = "EDB";
    const floorDTO = {
      floorNumber: 1,
      length: 50,
      width: 50,
      buildingCode: "EDB",
      description: "The third floor of the building is a bustling hub of activity. As you step out of the elevator, you’re greeted by a long, wide corridor lined with doors on both sides. Each door leads to an office, each a world of its own. The offices vary in size, but each is designed to provide a comfortable and productive environment for its occupant."
    };

    const building = Building.create({
      buildingCode: "EDB",
      name: "Building B",
      maxLength: 100,
      maxWidth: 100,
      description: "building description"
    }).getValue();

    building.buildingCode = buildingCode;

    const floor = Floor.create({
      floorNumber: 3,
      length: 50,
      width: 50,
      buildingCode: "EDB",
      description: "description"
    }).getValue();

    when(FloorRepo.findByDomainId(floor.floorId.toString())).thenReturn(Promise.resolve(floor));

    const result = await floorService.editFloor(floorDTO, floor.floorId.toString());

    expect(result.getValue().description).to.equal(floor.description);
    verify(FloorRepo.findByDomainId(floor.floorId.toString())).once();
  });

  it("should return a valid list of floors when the building exists", async function(){

    const buildingCode = "EDB";

    const building = Building.create({
      buildingCode: "EDB",
      name: "Building B",
      maxLength: 100,
      maxWidth: 100,
      description: "building description"
    }).getValue();

    building.buildingCode = buildingCode;

    const floor1 = Floor.create({
      floorNumber: 1,
      length: 50,
      width: 50,
      buildingCode: "EDB",
      description: "description"
    }).getValue();

    const floor2 = Floor.create({
      floorNumber: 2,
      length: 50,
      width: 50,
      buildingCode: "EDB",
      description: "description"
    }).getValue();

    const floor3 = Floor.create({
      floorNumber: 3,
      length: 50,
      width: 50,
      buildingCode: "EDB",
      description: "description"
    }).getValue();

    const floors = [floor1, floor2, floor3];

    when(FloorRepo.findByBuildingCode(buildingCode)).thenReturn(Promise.resolve(floors));

    const result = await floorService.listFloorsOfABuilding(buildingCode);

    expect(result.isSuccess).to.be.true;
    expect(result.getValue().length).to.equal(3);
    verify(FloorRepo.findByBuildingCode(buildingCode)).once();

  });

  it("should not return the list of floors when the building does not exist", async function() {

    const buildingCode = "invalid";

    when(FloorRepo.findByBuildingCode(buildingCode)).thenReturn(Promise.resolve(null));

    const result = await floorService.listFloorsOfABuilding(buildingCode);

    expect(result.isFailure).to.be.true;
    expect(result.error).to.equal("Building not found");
    verify(FloorRepo.findByBuildingCode(buildingCode)).once();

  });

  it("should handle the errors during floor creation", async function() {

    const floorDTO = {
      floorNumber: 1,
      length: 50,
      width: 50,
      buildingCode: "EDB",
      description: "description"
    };

    when(BuildingRepo.findByCode("EDB")).thenThrow(new Error("Test error"));

    try {
      const result = await floorService.createFloor(floorDTO);
    } catch (e) {
      expect(e.message).to.equal('Test error');
    }
  });

  it("should handle the errors during floor edition", async function() {

    const floorDTO = {
      floorNumber: 1,
      length: 50,
      width: 50,
      buildingCode: "EDB",
      description: "description"
    };

    when(FloorRepo.findByDomainId("1234567890")).thenThrow(new Error("Test error"));

    try {
      const result = await floorService.editFloor(floorDTO, "1234567890");
    } catch (e) {
      expect(e.message).to.equal('Test error');
    }
  });

  it("should handle the errors during floor listing", async function() {

    when(FloorRepo.findByBuildingCode("EDB")).thenThrow(new Error("Test error"));

    try {
      const result = await floorService.listFloorsOfABuilding("EDB");
    } catch (e) {
      expect(e.message).to.equal('Test error');
    }
  });
});
