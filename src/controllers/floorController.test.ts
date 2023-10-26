/*import * as sinon from 'sinon';
import { Response, Request, NextFunction } from 'express';
import { Container } from 'typedi';
import config from "../../config";
import { Result } from '../core/logic/Result';
import IFloorService from '../services/IServices/IFloorService';
import IFloorDTO from '../dto/IFloorDTO';
import FloorController from './floorController';

describe('floor controller', function () {
    beforeEach(function() {
    });

    it('createFloor: returns json with floorDTO values', async function () {
        let body = { "name":'floor12', "buildingCode": "123" };
        let req: Partial<Request> = {};
        req.body = body;

        let res: Partial<Response> = {
            json: sinon.spy()
        };
        let next: Partial<NextFunction> = () => {};

        let floorServiceClass = require(config.services.floor.path).default;
        let floorServiceInstance = Container.get(floorServiceClass)
        Container.set(config.services.floor.name, floorServiceInstance);

        floorServiceInstance = Container.get(config.services.floor.name);
        sinon.stub(floorServiceInstance, "createFloor").returns( Result.ok<IFloorDTO>( {"id":"123", "name": req.body.name, "buildingCode": req.body.buildingCode} ));

        const ctrl = new FloorController(floorServiceInstance as IFloorService);

        await ctrl.createFloor(<Request>req, <Response>res, <NextFunction>next);

        sinon.assert.calledOnce(res.json);
        sinon.assert.calledWith(res.json, sinon.match({ "id": "123","name": req.body.name, "buildingCode": req.body.buildingCode}));
    });

    it('editFloor: returns json with floorDTO values', async function () {
        let body = { "name":'floor12', "buildingCode": "123" };
        let req: Partial<Request> = {};
        req.body = body;
        req.params = { "domainID": "123" };

        let res: Partial<Response> = {
            json: sinon.spy()
        };
        let next: Partial<NextFunction> = () => {};

        let floorServiceClass = require(config.services.floor.path).default;
        let floorServiceInstance = Container.get(floorServiceClass)
        Container.set(config.services.floor.name, floorServiceInstance);

        floorServiceInstance = Container.get(config.services.floor.name);
        sinon.stub(floorServiceInstance, "editFloor").returns( Result.ok<IFloorDTO>( {"id":"123", "name": req.body.name, "buildingCode": req.body.buildingCode} ));

        const ctrl = new FloorController(floorServiceInstance as IFloorService);

        await ctrl.editFloor(<Request>req, <Response>res, <NextFunction>next);

        sinon.assert.calledOnce(res.json);
        sinon.assert.calledWith(res.json, sinon.match({ "id": "123","name": req.body.name, "buildingCode": req.body.buildingCode}));
    });

    it('listFloorsOfABuilding: returns json with array of floorDTO values', async function () {
        let req: Partial<Request> = {};
        req.params = { "buildingCode": "123" };

        let res: Partial<Response> = {
            json: sinon.spy()
        };
        let next: Partial<NextFunction> = () => {};

        let floorServiceClass = require(config.services.floor.path).default;
        let floorServiceInstance = Container.get(floorServiceClass)
        Container.set(config.services.floor.name, floorServiceInstance);

        floorServiceInstance = Container.get(config.services.floor.name);
        sinon.stub(floorServiceInstance, "listFloorsOfABuilding").returns( Result.ok<Array<IFloorDTO>>( [{"id":"123", "name": "floor12", "buildingCode": "123"}] ));

        const ctrl = new FloorController(floorServiceInstance as IFloorService);

        await ctrl.listFloorsOfABuilding(<Request>req, <Response>res, <NextFunction>next);

        sinon.assert.calledOnce(res.json);
        sinon.assert.calledWith(res.json, sinon.match([{"id":"123", "name": "floor12", "buildingCode": "123"}]));
    });
}); */