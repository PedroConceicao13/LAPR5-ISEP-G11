import { instance, mock, verify, when } from "ts-mockito";
import IBuildingRepo from "../../../src/services/IRepos/IBuildingRepo";
import IFloorRepo from "../../../src/services/IRepos/IFloorRepo";
import IFloorService from "../../../src/services/IServices/IFloorService";
import { expect } from "chai";
import FloorService from "../../../src/services/floorService";
import { Building } from "../../../src/domain/building";
import { Floor } from "../../../src/domain/floor";
import { UniqueEntityID } from "../../../src/core/domain/UniqueEntityID";
import sinon, { stub } from "sinon";
import { Container } from "typedi";
import config from "../../../config";

describe("FloorService", function() {

  const sandbox = sinon.createSandbox();

  let loggerMock;
  let floorRepoMock
  let floorServiceMock
  let buildingRepoMock

  describe('create floor', () => {
    beforeEach(() => {
      Container.reset();

      loggerMock = {
        error: sinon.stub(),
      };

      Container.set("logger", loggerMock);

      floorRepoMock = {
        save: sinon.stub(),
        findByDomainId: sinon.stub(),
        findByBuildingCodeAndFloorNumber: sinon.stub()
      };

      Container.set(config.repos.floor.name, floorRepoMock);

      buildingRepoMock = {
        save: sinon.stub(),
        findByDomainId: sinon.stub(),
        findByCode: sinon.stub()
      }

      Container.set(config.repos.building.name, buildingRepoMock)

      floorServiceMock = {
        createFloor: sinon.stub()
      }

      Container.set(config.services.floor.name, floorServiceMock);
    })


  })


  afterEach(function() {
  });

  it("should return a failure result when the building does not exist", async function() {
    const buildingCode = "invalid";
    const floorDTO = {
      floorNumber: 1,
      length: 50,
      width: 50,
      buildingCode: "invalid",
      description: "description",
      domainID: "123123123123123"
    };


    const result = await floorServiceMock.createFloor(floorDTO);

    try {
      expect(result.isFailure).to.be.true;
      expect(result.error).to.equal("Building not found");
    } catch (e) {
      if (e.message !== "Building not found") {
        throw e;
      }
    }
    verify(buildingRepoMock.findByCode(buildingCode)).once();
  });

  it('should define createFloor', function() {
    expect(floorServiceMock.createFloor).to.not.be.undefined;
  });

  it("should return a failure result when the floor already exists in that building", async function() {

  });
});
