// @ts-ignore
import sinon from "sinon";
import { Request, Response } from "express";

import {IUserDTO} from "../../src/dto/IUserDTO";
import IAuthService from "../../src/services/IServices/IAuthService";
import IAuthController from "../../src/controllers/IControllers/IAuthController";
import AuthService from "../../src/services/authService";
import AuthController from "../../src/controllers/authController";
import IUserRepo from "../../src/services/IRepos/IUserRepo";
import UserRepo from "../../src/repos/userRepo";
import SignupRequestRepo from "../../src/repos/signupRequestRepo";
import ISignupRequestRepo from "../../src/services/IRepos/ISignupRequestRepo";

describe('Auth Integration Test', function () {
  let userRepo: IUserRepo;
  let signupRequestRepo: ISignupRequestRepo;
  let authService: IAuthService;
  let authController: IAuthController;
  let signupRequestRegistryRepo: any;


  beforeEach(function () {
    userRepo = sinon.createStubInstance(UserRepo);
    signupRequestRepo = sinon.createStubInstance(SignupRequestRepo);
    authService = new AuthService(userRepo as any, signupRequestRepo as any, signupRequestRegistryRepo as any);
    authController = new AuthController(authService as any);
  });

  /**
   * Register Tests
    */
  it('should register a new user with valid data', async () => {
    let req: Partial<Request> = {
      body: {
        firstName: 'John',
        lastName: 'Doe',
        email: 'john.doe@isep.ipp.pt',
        phone: '923456789',
        nif: '123456789',
        password: 'P@ssw0rd123',
        role: "USER",
      } as IUserDTO
    };

    let res: Partial<Response> = {
      json: sinon.stub(),
      status: sinon.stub().returnsThis(),
      send: sinon.stub(),
    };

    (userRepo.findByEmail as sinon.SinonStub).returns(null);

    // Execução
    await authController.register(req as Request, res as Response, () => {});

    // Verificação
    sinon.assert.calledOnce(res.status as sinon.SinonStub);
    sinon.assert.calledWith(res.status as sinon.SinonStub, 201);
  });

  it('should reject registration with invalid email domain', async function () {
    const req: Partial<Request> = {
      body: {
        firstName: 'John',
        lastName: 'Doe',
        email: 'john.doe@example.com', // Invalid domain
        phone: '923456789',
        nif: '123456789',
        password: 'P@ssw0rd123',
        role: "USER",
      } as IUserDTO
    };

    const res: Partial<Response> = {
      json: sinon.stub(),
      status: sinon.stub().returnsThis(),
      send: sinon.stub(),
    };

    // Execução
    await authController.register(req as Request, res as Response, () => {});

    // Verificação
    sinon.assert.calledOnce(res.status as sinon.SinonStub);
    sinon.assert.calledWith(res.status as sinon.SinonStub, 400);
  });

  it('should reject registration with invalid password', async function () {
    const req: Partial<Request> = {
      body: {
        firstName: 'John',
        lastName: 'Doe',
        email: 'john.doe@isep.ipp.pt',
        phone: '923456789',
        nif: '123456789',
        password: 'invalidpassword', // Invalid password format
        role: "USER",
      }
    };

    const res: Partial<Response> = {
      json: sinon.stub(),
      status: sinon.stub().returnsThis(),
      send: sinon.stub(),
    };

    // Execução
    await authController.register(req as Request, res as Response, () => {});

    // Verificação
    sinon.assert.calledOnce(res.status as sinon.SinonStub);
    sinon.assert.calledWith(res.status as sinon.SinonStub, 400);
  });

  it('should reject registration if save throws an exception', async function () {
    const req: Partial<Request> = {
      body: {
        firstName: 'John',
        lastName: 'Doe',
        email: 'john.doe@isep.ipp.pt',
        phone: '923456789',
        nif: '123456789',
        password: 'invalidpassword', // Invalid password format
        role: "USER",
      }
    };

    const res: Partial<Response> = {
      json: sinon.stub(),
      status: sinon.stub().returnsThis(),
      send: sinon.stub(),
    };

    (userRepo.save as sinon.SinonStub).throws();

    // Execução
    await authController.register(req as Request, res as Response, () => {});

    // Verificação
    sinon.assert.calledOnce(res.status as sinon.SinonStub);
    sinon.assert.calledWith(res.status as sinon.SinonStub, 400);
  });

  /**
   * Get Roles Tests
    */
  it('should get roles', async function () {
    const res: Partial<Response> = {
      json: sinon.stub(),
      status: sinon.stub().returnsThis(),
      send: sinon.stub(),
    };

    // Execução
    await authController.getRoles({} as Request, res as Response, () => {});

    // Verificação
    sinon.assert.calledOnce(res.status as sinon.SinonStub);
    sinon.assert.calledWith(res.status as sinon.SinonStub, 200);
  });
});
