import {Request, Response} from 'express';
import {Result} from '../../../src/core/logic/Result';
import IAuthService from '../../../src/services/IServices/IAuthService';
import AuthController from '../../../src/controllers/authController';
import AuthService from "../../../src/services/authService";
// @ts-ignore
import sinon from "sinon";
import {IUserDTO} from "../../../src/dto/IUserDTO";
// @ts-ignore
import assert from "assert";


describe('AuthController', function () {
  let authService: IAuthService;
  let authController: AuthController;

  beforeEach(function () {
    authService = sinon.createStubInstance(AuthService);
    authController = new AuthController(authService as any);
  });

  it('should register a user successfully', async function () {
    const requestBody: IUserDTO = {
      firstName: 'John',
      lastName: 'Doe',
      email: 'email@isep.ipp.pt',
      phone: '92345678',
      nif: '123456789',
      password: 'P@ssw0rd10',
      role: 'USER'
    };

    const req: Partial<Request> = {
      body: requestBody,
    };

    const res: Partial<Response> = {
      json: sinon.stub(),
      status: sinon.stub().returnsThis(),
      send: sinon.stub(),
    };

    const registeredUser: IUserDTO = {
      firstName: 'John',
      lastName: 'Doe',
      email: 'email@isep.ipp.pt',
      phone: '92345678',
      nif: '123456789',
      password: 'P@ssw0rd10',
      role: 'USER'
    };

    (authService.register as sinon.SinonStub).resolves(Result.ok<IUserDTO>(registeredUser));

    // Act
    await authController.register(req as Request, res as Response, () => {
    });

    // Assert
    sinon.assert.calledOnce(res.status as sinon.SinonStub);
    sinon.assert.calledWith(res.status as sinon.SinonStub, 201);
    sinon.assert.calledOnce(res.json as sinon.SinonStub);
    sinon.assert.calledWith(res.json as sinon.SinonStub, registeredUser);
  });

  it('should handle registration failure', async function () {
    const requestBody: IUserDTO = {
      firstName: 'John',
      lastName: 'Doe',
      email: 'email@isep.ipp.pt',
      phone: '92345678',
      nif: '123456789',
      password: 'P@ssw0rd10',
      role: 'USER'
    };

    const req: Partial<Request> = {
      body: requestBody,
    };

    const res: Partial<Response> = {
      json: sinon.stub(),
      status: sinon.stub().returnsThis(),
      send: sinon.stub(),
    };

    const registrationError = new Error('Registration failed');
    (authService.register as sinon.SinonStub).resolves(Result.fail<IUserDTO>(registrationError));

    // Act
    try {
      await authController.register(req as Request, res as Response, () => {});
    } catch (e) {
      assert(e)
    }
  });

  it('should handle any error thrown', async function () {
    const requestBody: IUserDTO = {
      firstName: 'John',
      lastName: 'Doe',
      email: 'email@isep.ipp.pt',
      phone: '92345678',
      nif: '123456789',
      password: 'P@ssw0rd10',
      role: 'USER'
    };

    const req: Partial<Request> = {
      body: requestBody,
    };

    const res: Partial<Response> = {
      json: sinon.stub(),
      status: sinon.stub().returnsThis(),
      send: sinon.stub(),
    };

    const registrationError = new Error('Registration failed');
    (authService.register as sinon.SinonStub).throws(registrationError);

    // Act
    try {
      await authController.register(req as Request, res as Response, () => {});
    } catch (e) {
      assert(e)
    }
  });

  it('should get roles successfully', function () {
    const req: Partial<Request> = {};
    const res: Partial<Response> = {
      json: sinon.stub(),
      status: sinon.stub().returnsThis(),
      send: sinon.stub(),
    };

    const roles = ['role1', 'role2'];
    (authService.getRoles as sinon.SinonStub).returns(roles);

    // Act
    authController.getRoles(req as Request, res as Response, () => {
    });

    // Assert
    sinon.assert.calledOnce(res.status as sinon.SinonStub);
    sinon.assert.calledWith(res.status as sinon.SinonStub, 200);
    sinon.assert.calledOnce(res.json as sinon.SinonStub);
    sinon.assert.calledWith(res.json as sinon.SinonStub, roles);
  });

  it('should handle getRoles failure', function () {
    const req: Partial<Request> = {};
    const res: Partial<Response> = {
      json: sinon.stub(),
      status: sinon.stub().returnsThis(),
      send: sinon.stub(),
    };

    const getRolesError = new Error('Failed to get roles');
    (authService.getRoles as sinon.SinonStub).throws(getRolesError);

    try {
      authController.getRoles(req as Request, res as Response, () => {
      })
    } catch (e) {
      assert(e)
    }
  });
});
