/** import 'reflect-metadata';

import * as sinon from "sinon";
import { Response, Request, NextFunction } from "express";
import { Container } from "typedi";
import { Result } from "../../../src/core/logic/Result";
import config from "../../../config";
import IFloorDTO from "../../../src/dto/IFloorDTO";
import FloorController from "../../../src/controllers/floorController";
import IFloorService from "../../../src/services/IServices/IFloorService";

describe("FloorService", function() {

  const sandbox = sinon.createSandbox();

  let loggerMock;
  let floorRepoMock;
  let buildingRepoMock;

  describe("create floor", () => {

    beforeEach(() => {
      Container.reset();

      loggerMock = {
        error: sinon.stub()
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
      };

      Container.set(config.repos.building.name, buildingRepoMock);

      let realFloorService = require("../../../src/services/floorService").default;
      let floorServiceInstance = Container.get(realFloorService);
      Container.set(config.services.floor.name, floorServiceInstance);
    });

  });

  afterEach(function() {
    sandbox.restore();
  });

  it("should create a valid floor using floorService stub results", async function() {
    // Arrange
    let requestBody = {
      "floorNumber": 1,
      "length": 50,
      "width": 50,
      "buildingCode": "EDB",
      "description": "description",
    };

    let req: Partial<Request> = {
      body: requestBody
    };

    let res: Partial<Response> = {
      json: sinon.spy(),
      status: sinon.stub().returnsThis(),
      send: sinon.spy()
    };

    let floorServiceInstance = Container.get(config.services.floor.name);
    sinon.stub(floorServiceInstance, 'createFloor').returns(Result.ok<IFloorDTO>(requestBody));

    const ctrl = new FloorController(floorServiceInstance as IFloorService);

    // Act
    await ctrl.createFloor(<Request>req, <Response>res, <NextFunction>undefined);

    // Assert
    sinon.assert.calledOnce(res.json);
    sinon.assert.calledWith(res.json, sinon.match(requestBody));
  });
});
 **/
