import {expect} from "chai";
import {anything, instance, mock, when} from "ts-mockito";
import IAuthService from "../../../src/services/IServices/IAuthService";
import IUserRepo from "../../../src/services/IRepos/IUserRepo";
import {UserRole} from "../../../src/domain/user/userRole";
import {IUserDTO} from "../../../src/dto/IUserDTO";
import {User} from "../../../src/domain/user/user";
import AuthService from "../../../src/services/authService";
// @ts-ignore
import assert from "assert";
import ISignupRequestRepo from "../../../src/services/IRepos/ISignupRequestRepo";
import {SignupRequest} from "../../../src/domain/user/signupRequest";
import ISignupRequestRegistryRepo from "../../../src/services/IRepos/ISignupRequestRegistryRepo";
import {RegistryStatus} from "../../../src/domain/user/registryStatus";
import config from "../../../config";
import {Result} from "../../../src/core/logic/Result";

const axios = require('axios');
const MockAdapter = require('axios-mock-adapter');

describe("AuthService", function () {
  let authService: IAuthService;
  let userRepo: IUserRepo;
  let signupRequestRepo: ISignupRequestRepo;
  let axiosMock: any;
  let signupRequestRegistryRepo: ISignupRequestRegistryRepo;

  beforeEach(() => {
    axiosMock = new MockAdapter(axios);
    userRepo = mock<IUserRepo>();
    signupRequestRepo = mock<ISignupRequestRepo>();
    signupRequestRegistryRepo = mock<ISignupRequestRegistryRepo>();
    authService = new AuthService(instance(userRepo), instance(signupRequestRepo), instance(signupRequestRegistryRepo));
  });

  it("should register a new user", async () => {
    // Arrange
    const userDTO: IUserDTO = {
      firstName: "John",
      lastName: "Doe",
      email: "john.doe@isep.ipp.pt",
      phone: "912345678",
      nif: "123456789",
      password: "P@ssword123",
      role: "USER",
    };

    when(userRepo.findByEmail(anything())).thenResolve(null);
    when(userRepo.save(anything())).thenResolve((await User.create(userDTO)).getValue());

    // Act
    const result = await authService.register(userDTO);

    // Assert
    expect(result.isSuccess).to.be.true;
    expect(result.getValue().email).to.equal(userDTO.email);
  });

  it("should fail to register an existing user", async () => {
    // Arrange
    const userDTO: IUserDTO = {
      firstName: "John",
      lastName: "Doe",
      email: "john.doe@isep.ipp.pt",
      phone: "912345678",
      nif: "123456789",
      password: "P@ssword123",
      role: "USER",
    };

    when(userRepo.findByEmail(anything())).thenResolve((await User.create(userDTO)).getValue());

    // Act
    const result = await authService.register(userDTO);

    // Assert
    expect(result.isFailure).to.be.true;
    expect(result.errorValue()).to.equal("User already exists");
  });

  it("should get roles excluding USER role", () => {
    // Act
    const roles = authService.getRoles();

    // Assert
    expect(roles).to.have.length(Object.keys(UserRole).length - 1); // Excluding USER role
    expect(roles).to.not.include(UserRole.USER.toString());
  });

  it("should handle user creation failure", async () => {
    // Arrange
    const userDTO: IUserDTO = {
      firstName: "John",
      lastName: "Doe",
      email: "john.doe@example.com",
      phone: "123456789",
      nif: "123456789",
      password: "P@ssw0rd10",
      role: "ADMIN",
    };

    // Simulate a failure during user creation
    when(userRepo.findByEmail(anything())).thenResolve(null);
    when(userRepo.save(anything())).thenResolve(null);

    // Act
    const result = await authService.register(userDTO);

    // Assert
    assert(result.isFailure);
  });

  it("should not register a new user with an invalid password", async () => {
    // Arrange
    const userDTO: IUserDTO = {
      firstName: "John",
      lastName: "Doe",
      email: "john.doe@example.com",
      phone: "123456789",
      nif: "123456789",
      password: "password",
      role: "ADMIN",
    };

    // Act
    const result = await authService.register(userDTO);

    // Assert
    assert(result.isFailure);
  });

  it("should handle any error thrown at registration", async () => {
    // Arrange
    const userDTO: IUserDTO = {
      firstName: "John",
      lastName: "Doe",
      email: "john.doe@isep.ipp.pt",
      phone: "923456789",
      nif: "123456789",
      password: "password123",
      role: "ADMIN",
    };

    // Simulate a failure during user creation
    when(userRepo.findByEmail(anything())).thenThrow(new Error("Unexpected error"));
    when(userRepo.save(anything())).thenResolve(null);

    // Act
    const result = await authService.register(userDTO);

    // Assert
    assert(result.isFailure);
  });

  it('should create a valid signup request', async () => {
    // Arrange
    const signupRequest = {
      firstName: 'John',
      lastName: 'Doe',
      email: 'john.doe@isep.ipp.pt',
      phone: '912345678',
      nif: '123456789',
      password: 'P@ssword123',
    }

    // Act
    const result = await authService.signup(signupRequest);

    // Assert
    assert(result.isSuccess);
  });

  it('should handle any error thrown at signup request creation', async () => {
    // Arrange
    const signupRequest = {
      firstName: 'John',
      lastName: 'Doe',
      email: 'john.doe@isep.ipp.pt',
      phone: '912345678',
      nif: '123456789',
      password: 'P@ssword123',
    }

    // Act
    when(signupRequestRepo.findByEmail(anything())).thenThrow(new Error('Unexpected error'));
    const result = await authService.signup(signupRequest);

    // Assert
    assert(result.isFailure);
  });

  it('should fail to create a signup request for an existing user', async () => {
    // Arrange
    const signupRequest = {
      firstName: 'John',
      lastName: 'Doe',
      email: 'john.doe@isep.ipp.pt',
      phone: '912345678',
      nif: '123456789',
      password: 'P@ssword123',
    }

    const user = await User.create({
      firstName: "Administrator",
      lastName: "Administrator",
      email: "admin@isep.ipp.pt",
      phone: "912345678",
      role: "ADMIN"
    } as IUserDTO);

    // Act
    when(userRepo.findByEmail(anything())).thenResolve(user.getValue());
    const result = await authService.signup(signupRequest);

    // Assert
    assert(result.isFailure);
  });

  it('should fail to create a signup request for an existing request', async () => {
    // Arrange
    const signupRequest = {
      firstName: 'John',
      lastName: 'Doe',
      email: 'john.doe@isep.ipp.pt',
      phone: '912345678',
      nif: '123456789',
      password: 'P@ssword123',
    }

    const existingRequest = await SignupRequest.create({
      firstName: 'John',
      lastName: 'Doe',
      email: 'john.doe@isep.ipp.pt',
      phone: '912345678',
      nif: '123456789',
      password: 'P@ssword123',
    })

    // Act
    when(signupRequestRepo.findByEmail(anything())).thenResolve(existingRequest.getValue());
    const result = await authService.signup(signupRequest);

    // Assert
    assert(result.isFailure);
  });

  it('should handle signup request creation failure', async () => {
    // Arrange
    const signupRequest = {
      firstName: null,
      lastName: null,
      email: null,
      phone: null,
      nif: null,
      password: null,
    };

    // Act
    when(userRepo.findByEmail(anything())).thenResolve(null);
    when(signupRequestRepo.findByEmail(anything())).thenResolve(null);
    const result = await authService.signup(signupRequest);

    // Assert
    assert(result.isFailure);
  });

  it('should get a user profile', async () => {
    const user = await User.create({
      firstName: "Administrator",
      lastName: "Administrator",
      email: "admin@isep.ipp.pt",
      phone: "912345678",
      role: "ADMIN"
    } as IUserDTO);

    // Act
    when(userRepo.findByEmail(anything())).thenResolve(user.getValue());
    const result = await authService.profile(user.getValue().email);

    // Assert
    assert(result.isSuccess);
  });

  it('should fail when user does not exist', async () => {
    when(userRepo.findByEmail(anything())).thenResolve(null)
    const result = await authService.profile("admin@isep.ipp.pt");

    // Assert
    assert(result.isFailure);
  });

  it('should handle user profile retrieval failure', async () => {
    when(userRepo.findByEmail(anything())).thenThrow(new Error('Unexpected error'));
    const result = await authService.profile("admin@isep.ipp.pt");

    // Assert
    assert(result.isFailure);
  });

  it('should delete an account successfully', async () => {
    const user = (await User.create({
      firstName: "Administrator",
      lastName: "Test",
      email: "email@isep.ipp.pt",
      phone: "912345678",
      role: "ADMIN"
    } as IUserDTO)).getValue();

    when(userRepo.findByEmail(anything())).thenResolve(user);
    axiosMock.onDelete().reply(200, {});
    axiosMock.onPost().reply(200, {
      data: {
        access_token: 'token',
      }
    });

    const result = await authService.deleteAccount(user.email, 'password');

    assert(result.isSuccess);
  });

  it('should fail to delete an account when user does not exist', async () => {
    when(userRepo.findByEmail(anything())).thenResolve(null);
    const result = await authService.deleteAccount('email@isep.ipp.pt', 'password');

    assert(result.isFailure);
  });

  it('should fail to delete an account when password is incorrect', async () => {
    const user = (await User.create({
      firstName: "Administrator",
      lastName: "Test",
      email: "email@isep.ipp.pt",
      phone: "912345678",
      role: "ADMIN"
    } as IUserDTO)).getValue();

    when(userRepo.findByEmail(anything())).thenResolve(user);
    axiosMock.onPost().reply(200, {});
    axiosMock.onDelete().reply(401, {});

    const result = await authService.deleteAccount(user.email, 'password');

    assert(result.isFailure);
  });

  it('should fail to delete an account if token is unavailable', async () => {
    const user = (await User.create({
      firstName: "Administrator",
      lastName: "Test",
      email: "email@isep.ipp.pt",
      phone: "912345678",
      role: "ADMIN"
    } as IUserDTO)).getValue();

    when(userRepo.findByEmail(anything())).thenResolve(user);
    axiosMock.onPost().reply(401, {});

    const result = await authService.deleteAccount(user.email, 'password');

    assert(result.isFailure);
  });

  it('should handle repository delete throwing an error', async () => {
    const user = (await User.create({
      firstName: "Administrator",
      lastName: "Test",
      email: "email@isep.ipp.pt",
      phone: "912345678",
      role: "ADMIN"
    } as IUserDTO)).getValue();

    when(userRepo.findByEmail(anything())).thenResolve(user);
    axiosMock.onDelete().reply(200, {});
    axiosMock.onPost().reply(200, {
      data: {
        access_token: 'token',
      }
    });
    when(userRepo.delete(anything())).thenThrow(new Error('Unexpected error'));

    const result = await authService.deleteAccount(user.email, 'password');

    assert(result.isFailure);
  });

  it('should edit user data successfully', async () => {
    const user = (await User.create({
      firstName: "Administrator",
      lastName: "Test",
      email: "email@isep.ipp.pt",
      phone: "912345678",
      role: "ADMIN"
    } as IUserDTO)).getValue();

    const userData = {
      firstName: "User",
      lastName: "Different",
      phone: "911222333",
    } as IUserDTO;

    when(userRepo.findByEmail(anything())).thenResolve(user);
    when(userRepo.save(anything())).thenResolve(user);

    const result = await authService.editData(user.email, userData);

    assert(result.isSuccess);
  });

  it('should fail to edit user data if user does not exist', async () => {
    const userData = {
      firstName: "User",
      lastName: "Different",
      phone: "911222333",
    } as IUserDTO;

    when(userRepo.findByEmail(anything())).thenResolve(null);

    const result = await authService.editData('email@isep.ipp.pt', userData);

    assert(result.isFailure);
  });

  it('should handle errors thrown when editing user data', async () => {
    const userData = {
      firstName: "User",
      lastName: "Different",
      phone: "911222333",
    } as IUserDTO;

    when(userRepo.findByEmail(anything())).thenThrow(new Error('Unexpected error'));

    const result = await authService.editData("email@isep.ipp.pt", userData);

    assert(result.isFailure);
  });

  it('should handle repository save failure when editing user data', async () => {
    const user = (await User.create({
      firstName: "Administrator",
      lastName: "Test",
      email: "email@isep.ipp.pt",
      phone: "912345678",
      role: "ADMIN"
    } as IUserDTO)).getValue();

    const userData = {
      firstName: "User",
      lastName: "Different",
      phone: "911222333",
    } as IUserDTO;

    when(userRepo.findByEmail(anything())).thenResolve(user);
    when(userRepo.save(anything())).thenResolve(null);

    const result = await authService.editData(user.email, userData);

    assert(result.isFailure);
  });

  it('should get all signup requests', async () => {
    const signupRequest = await SignupRequest.create({
      firstName: 'John',
      lastName: 'Doe',
      email: 'pending@isep.ipp.pt',
      phone: '912345678',
      nif: '123456789',
      password: 'P@ssword123',
    });

    when(signupRequestRepo.findAll()).thenResolve([signupRequest.getValue()]);

    const result = await authService.getSignupRequests();

    assert(result.isSuccess);
  });

  it('should handle signup request retrieval failure', async () => {
    when(signupRequestRepo.findAll()).thenThrow(new Error('Unexpected error'));

    const result = await authService.getSignupRequests();

    assert(result.isFailure);
  });

  it('should handle signup request retrieval returning null', async () => {
    when(signupRequestRepo.findAll()).thenResolve(null);

    const result = await authService.getSignupRequests();

    assert(result.isFailure);
  });

  it('should reject correctly a signup request', async () => {
    const signupRequest = await SignupRequest.create({
      firstName: 'John',
      lastName: 'Doe',
      email: 'pending@isep.ipp.pt',
      phone: '912345678',
      nif: '123456789',
      password: 'P@ssword123',
    });

    when(signupRequestRepo.findByEmail(anything())).thenResolve(signupRequest.getValue());
    when(userRepo.findByEmail(anything())).thenResolve(null);
    when(signupRequestRegistryRepo.save(anything())).thenResolve(null);
    when(signupRequestRepo.delete(anything())).thenResolve();

    const result = await authService.evaluateSignupRequest(signupRequest.getValue().email, "I want to", RegistryStatus.REJECTED);

    assert(result.isSuccess);
  });

  it('should approve correctly a signup request', async () => {
    const signupRequest = await SignupRequest.create({
      firstName: 'John',
      lastName: 'Doe',
      email: 'pending@isep.ipp.pt',
      phone: '912345678',
      nif: '123456789',
      password: 'P@ssword123',
    });

    when(signupRequestRepo.findByEmail(anything())).thenResolve(signupRequest.getValue());
    when(userRepo.findByEmail(anything())).thenResolve(null);
    when(signupRequestRegistryRepo.save(anything())).thenResolve(null);
    when(signupRequestRepo.delete(anything())).thenResolve();
    when(userRepo.save(anything())).thenResolve(null);
    axiosMock.onPost(`https://${config.auth0_domain}/api/v2/users`).reply(201, {})
    axiosMock.onPost(`https://${config.auth0_domain}/oauth/token`).reply(200, {
      data: {
        access_token: 'token',
      }
    });

    const result = await authService.evaluateSignupRequest(signupRequest.getValue().email, "I want to", RegistryStatus.APPROVED);

    assert(result.isSuccess);
  });

  it('should not evaluate non existing signup request', async () => {
    when(signupRequestRepo.findByEmail(anything())).thenResolve(null);

    const result = await authService.evaluateSignupRequest("pending@isep.ipp.pt", "I want to", RegistryStatus.APPROVED);

    assert(result.isFailure);
  });

  it('should reject signup request if user already exists', async () => {
    const signupRequest = await SignupRequest.create({
      firstName: 'John',
      lastName: 'Doe',
      email: 'pending@isep.ipp.pt',
      phone: '912345678',
      nif: '123456789',
      password: 'P@ssword123',
    });

    const user = await User.create({
      firstName: "Administrator",
      lastName: "Administrator",
      email: "pending@isep.ipp.pt",
      phone: "912345678",
      role: "ADMIN",
    } as IUserDTO);

    when(signupRequestRepo.findByEmail(anything())).thenResolve(signupRequest.getValue());
    when(userRepo.findByEmail(anything())).thenResolve(user.getValue());
    when(signupRequestRegistryRepo.save(anything())).thenResolve(null);
    when(signupRequestRepo.delete(anything())).thenResolve();
    when(userRepo.save(anything())).thenResolve(null);
    axiosMock.onPost(`https://${config.auth0_domain}/api/v2/users`).reply(201, {})
    axiosMock.onPost(`https://${config.auth0_domain}/oauth/token`).reply(200, {
      data: {
        access_token: 'token',
      }
    });

    const result = await authService.evaluateSignupRequest('pending@isep.ipp.pt', "I want to", RegistryStatus.APPROVED);

    assert(result.isSuccess);
    assert(result.getValue().status === RegistryStatus.REJECTED);
  });

  it('should handle signup request registry creation error at signup request evaluation', async () => {
    const signupRequest = await SignupRequest.create({
      firstName: 'John',
      lastName: 'Doe',
      email: 'pending@isep.ipp.pt',
      phone: '912345678',
      nif: '123456789',
      password: 'P@ssword123',
    });

    when(signupRequestRepo.findByEmail(anything())).thenResolve(signupRequest.getValue());
    when(userRepo.findByEmail(anything())).thenResolve(null);
    when(signupRequestRegistryRepo.save(anything())).thenResolve(null);
    when(signupRequestRepo.delete(anything())).thenResolve();
    when(userRepo.save(anything())).thenResolve(null);
    axiosMock.onPost(`https://${config.auth0_domain}/api/v2/users`).reply(201, {})
    axiosMock.onPost(`https://${config.auth0_domain}/oauth/token`).reply(200, {
      data: {
        access_token: 'token',
      }
    });

    const result = await authService.evaluateSignupRequest('pending@isep.ipp.pt', null, RegistryStatus.REJECTED);

    assert(result.isFailure);
  });

  it('should handle any error thrown at signup request evaluation', async () => {
    when(signupRequestRepo.findByEmail(anything())).thenThrow(new Error('Unexpected error'));

    const result = await authService.evaluateSignupRequest('pending@isep.ipp.pt', "I want to", RegistryStatus.APPROVED);

    assert(result.isFailure);
  });

  it('should handle get token failure at signup request evaluation', async () => {
    const signupRequest = await SignupRequest.create({
      firstName: 'John',
      lastName: 'Doe',
      email: 'pending@isep.ipp.pt',
      phone: '912345678',
      nif: '123456789',
      password: 'P@ssword123',
    });

    when(signupRequestRepo.findByEmail(anything())).thenResolve(signupRequest.getValue());
    when(userRepo.findByEmail(anything())).thenResolve(null);
    when(signupRequestRegistryRepo.save(anything())).thenResolve(null);
    when(signupRequestRepo.delete(anything())).thenResolve();
    when(userRepo.save(anything())).thenResolve(null);
    axiosMock.onPost(`https://${config.auth0_domain}/api/v2/users`).reply(201, {})
    axiosMock.onPost(`https://${config.auth0_domain}/oauth/token`).reply(401, {});

    const result = await authService.evaluateSignupRequest(signupRequest.getValue().email, "I want to", RegistryStatus.APPROVED);
    assert(result.isFailure);
  });

  it('should handle auth0 creation failure at signup request evaluation', async () => {
    const signupRequest = await SignupRequest.create({
      firstName: 'John',
      lastName: 'Doe',
      email: 'pending@isep.ipp.pt',
      phone: '912345678',
      nif: '123456789',
      password: 'P@ssword123',
    });

    when(signupRequestRepo.findByEmail(anything())).thenResolve(signupRequest.getValue());
    when(userRepo.findByEmail(anything())).thenResolve(null);
    when(signupRequestRegistryRepo.save(anything())).thenResolve(null);
    when(signupRequestRepo.delete(anything())).thenResolve();
    when(userRepo.save(anything())).thenResolve(null);
    axiosMock.onPost(`https://${config.auth0_domain}/api/v2/users`).reply(401, {})
    axiosMock.onPost(`https://${config.auth0_domain}/oauth/token`).reply(201, {});

    const result = await authService.evaluateSignupRequest(signupRequest.getValue().email, "I want to", RegistryStatus.APPROVED);
    assert(result.isFailure);
  });
});
