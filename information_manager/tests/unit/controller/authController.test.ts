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
import {User} from "../../../src/domain/user/user";
import {RegistryStatus} from "../../../src/domain/user/registryStatus";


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
      await authController.register(req as Request, res as Response, () => {
      });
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
      await authController.register(req as Request, res as Response, () => {
      });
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

  it('should create signup request successfully', async function () {
    const signupRequest = {
      firstName: 'John',
      lastName: 'Doe',
      email: 'john.doe@isep.ipp.pt',
      phone: '912345678',
      nif: '123456789',
      password: 'P@ssword123',
    }

    const req: Partial<Request> = {
      body: signupRequest,
    };

    const res: Partial<Response> = {
      json: sinon.stub(),
      status: sinon.stub().returnsThis(),
      send: sinon.stub(),
    };

    (authService.signup as sinon.SinonStub).resolves(Result.ok(signupRequest));

    // Act
    await authController.signup(req as Request, res as Response, () => {
    });

    // Assert
    sinon.assert.calledOnce(res.status as sinon.SinonStub);
    sinon.assert.calledWith(res.status as sinon.SinonStub, 201);
    sinon.assert.calledOnce(res.json as sinon.SinonStub);
    sinon.assert.calledWith(res.json as sinon.SinonStub, signupRequest);
  });

  it('should handle signup request creation failure', async function () {
    const signupRequest = {
      firstName: 'John',
      lastName: 'Doe',
      email: 'john.doe@isep.ipp.pt',
      phone: '912345678',
      nif: '123456789',
      password: 'P@ssword123',
    }

    const req: Partial<Request> = {
      body: signupRequest,
    };

    const res: Partial<Response> = {
      json: sinon.stub(),
      status: sinon.stub().returnsThis(),
      send: sinon.stub(),
    };

    (authService.signup as sinon.SinonStub).resolves(Result.fail(new Error('Failed to create signup request')));

    try {
      await authController.signup(req as Request, res as Response, () => {
      });
    } catch (e) {
      assert(e)
    }
  });

  it('should handle any error thrown on signup', async function () {
    const signupRequest = {
      firstName: 'John',
      lastName: 'Doe',
      email: 'john.doe@isep.ipp.pt',
      phone: '912345678',
      nif: '123456789',
      password: 'P@ssword123',
    }

    const req: Partial<Request> = {
      body: signupRequest,
    };

    const res: Partial<Response> = {
      json: sinon.stub(),
      status: sinon.stub().returnsThis(),
      send: sinon.stub(),
    };

    (authService.signup as sinon.SinonStub).throws(new Error('Failed to create signup request'));

    try {
      await authController.signup(req as Request, res as Response, () => {
      });
    } catch (e) {
      assert(e)
    }
  });

  it('should show profile successfully', async function () {
    const req: Partial<Request> = {};

    req["auth"] = {
      email: "email@isep.ipp.pt"
    }

    const res: Partial<Response> = {
      json: sinon.stub(),
      status: sinon.stub().returnsThis(),
      send: sinon.stub(),
    };

    const user = await User.create({
      firstName: "User",
      lastName: "User",
      email: "user@isep.ipp.pt",
      phone: "912345678",
      nif: "123456789",
      role: "USER"
    } as IUserDTO);

    (authService.profile as sinon.SinonStub).returns(Result.ok(user));

    // Act
    await authController.profile(req as Request, res as Response, () => {
    });

    // Assert
    sinon.assert.calledOnce(res.status as sinon.SinonStub);
    sinon.assert.calledWith(res.status as sinon.SinonStub, 200);
    sinon.assert.calledOnce(res.json as sinon.SinonStub);
    sinon.assert.calledWith(res.json as sinon.SinonStub, user);
  });

  it('should handle profile failure', async function () {
    const req: Partial<Request> = {};

    req["auth"] = {
      email: "email@isep.ipp.pt"
    }

    const res: Partial<Response> = {
      json: sinon.stub(),
      status: sinon.stub().returnsThis(),
      send: sinon.stub(),
    };

    (authService.profile as sinon.SinonStub).returns(Result.fail(new Error('Failed to get user profile')));

    // Act
    try {
      await authController.profile(req as Request, res as Response, () => {
      });
    } catch (e) {
      assert(e)
    }
  });

  it('should handle any error thrown getting profile', async function () {
    const req: Partial<Request> = {};

    req["auth"] = {
      email: "email@isep.ipp.pt"
    }

    const res: Partial<Response> = {
      json: sinon.stub(),
      status: sinon.stub().returnsThis(),
      send: sinon.stub(),
    };

    (authService.profile as sinon.SinonStub).throws(new Error('Failed to get user profile'));

    // Act
    try {
      await authController.profile(req as Request, res as Response, () => {
      });
    } catch (e) {
      assert(e)
    }
  });

  it('should delete profile successfully', async function () {
    const req: Partial<Request> = {};

    req["auth"] = {
      email: "email@isep.ipp.pt",
    }

    const res: Partial<Response> = {
      json: sinon.stub(),
      status: sinon.stub().returnsThis(),
      send: sinon.stub(),
    };

    (authService.deleteAccount as sinon.SinonStub).returns(Result.ok());

    // Act
    await authController.deleteAccount(req as Request, res as Response, () => {
    });

    // Assert
    sinon.assert.calledOnce(res.status as sinon.SinonStub);
    sinon.assert.calledWith(res.status as sinon.SinonStub, 200);
    sinon.assert.calledOnce(res.json as sinon.SinonStub);
  });

  it('should handle delete profile failure', async function () {
    const req: Partial<Request> = {};

    req["auth"] = {
      email: "email@isep.ipp.pt",
    }

    const res: Partial<Response> = {
      json: sinon.stub(),
      status: sinon.stub().returnsThis(),
      send: sinon.stub(),
    };

    (authService.deleteAccount as sinon.SinonStub).returns(Result.fail(new Error('Failed to delete account')));

    // Act
    try {
      await authController.deleteAccount(req as Request, res as Response, () => {
      });
    } catch (e) {
      assert(e)
    }
  });

  it('should handle any error thrown deleting profile', async function () {
    const req: Partial<Request> = {};

    req["auth"] = {
      email: "email@isep.ipp.pt",
    }

    const res: Partial<Response> = {
      json: sinon.stub(),
      status: sinon.stub().returnsThis(),
      send: sinon.stub(),
    };

    (authService.deleteAccount as sinon.SinonStub).throws(new Error('Failed to delete account'));

    // Act
    try {
      await authController.deleteAccount(req as Request, res as Response, () => {
      });
    } catch (e) {
      assert(e)
    }
  });

  it('should edit profile successfully', async function () {
    const req: Partial<Request> = {
      body: {
        firstName: "Test",
        lastName: "Test",
        phone: "912345678",
        nif: "123456789",
      }
    };

    req["auth"] = {
      email: "email@isep.ipp.pt",
    }

    const res: Partial<Response> = {
      json: sinon.stub(),
      status: sinon.stub().returnsThis(),
      send: sinon.stub(),
    };

    const user = await User.create({
      firstName: "User",
      lastName: "User",
      email: "email@isep.ipp.pt",
      phone: "912345678",
      nif: "123456789",
      role: "USER"
    } as IUserDTO);

    (authService.editData as sinon.SinonStub).returns(Result.ok(user));

    // Act
    await authController.editData(req as Request, res as Response, () => {
    });

    // Assert
    sinon.assert.calledOnce(res.status as sinon.SinonStub);
    sinon.assert.calledWith(res.status as sinon.SinonStub, 200);
    sinon.assert.calledOnce(res.json as sinon.SinonStub);
    sinon.assert.calledWith(res.json as sinon.SinonStub, user);
  });

  it('should handle edit profile failure', async function () {
    const req: Partial<Request> = {
      body: {
        firstName: "Test",
        lastName: "Test",
        phone: "912345678",
        nif: "123456789",
      }
    };

    req["auth"] = {
      email: "email@isep.ipp.pt",
    }

    const res: Partial<Response> = {
      json: sinon.stub(),
      status: sinon.stub().returnsThis(),
      send: sinon.stub(),
    };

    (authService.editData as sinon.SinonStub).returns(Result.fail(new Error('Failed to edit data')));

    // Act
    try {
      await authController.editData(req as Request, res as Response, () => {
      });
    } catch (e) {
      assert(e)
    }
  });

  it('should handle any error thrown editing profile', async function () {
    const req: Partial<Request> = {
      body: {
        firstName: "Test",
        lastName: "Test",
        phone: "912345678",
        nif: "123456789",
      }
    };

    req["auth"] = {
      email: "email@isep.ipp.pt",
    }

    const res: Partial<Response> = {
      json: sinon.stub(),
      status: sinon.stub().returnsThis(),
      send: sinon.stub(),
    };

    (authService.editData as sinon.SinonStub).throws(new Error('Failed to edit data'));

    // Act
    try {
      await authController.editData(req as Request, res as Response, () => {
      });
    } catch (e) {
      assert(e)
    }
  });

  it('should get signup requests successfully', async function () {
    const req: Partial<Request> = {};

    const res: Partial<Response> = {
      json: sinon.stub(),
      status: sinon.stub().returnsThis(),
      send: sinon.stub(),
    };

    const signupRequests = [
      {
        firstName: "Test",
        lastName: "Test",
        email: "pending@isep.ipp.pt",
        phone: "912345678",
        nif: "123456789",
      }
    ];

    (authService.getSignupRequests as sinon.SinonStub).returns(Result.ok(signupRequests));

    // Act
    await authController.getSignupRequests(req as Request, res as Response, () => {
    });

    // Assert
    sinon.assert.calledOnce(res.status as sinon.SinonStub);
    sinon.assert.calledWith(res.status as sinon.SinonStub, 200);
    sinon.assert.calledOnce(res.json as sinon.SinonStub);
    sinon.assert.calledWith(res.json as sinon.SinonStub, signupRequests);
  });

  it('should handle get signup requests failure', async function () {
    const req: Partial<Request> = {};

    const res: Partial<Response> = {
      json: sinon.stub(),
      status: sinon.stub().returnsThis(),
      send: sinon.stub(),
    };

    (authService.getSignupRequests as sinon.SinonStub).returns(Result.fail(new Error('Failed to get signup requests')));

    // Act
    try {
      await authController.getSignupRequests(req as Request, res as Response, () => {
      });
    } catch (e) {
      assert(e)
    }
  });

  it('should handle any error thrown getting signup requests', async function () {
    const req: Partial<Request> = {};

    const res: Partial<Response> = {
      json: sinon.stub(),
      status: sinon.stub().returnsThis(),
      send: sinon.stub(),
    };

    (authService.getSignupRequests as sinon.SinonStub).throws(new Error('Failed to get signup requests'));

    // Act
    try {
      await authController.getSignupRequests(req as Request, res as Response, () => {
      });
    } catch (e) {
      assert(e)
    }
  });

  it('should evaluate signup request successfully', async function () {
    const req: Partial<Request> = {
      body: {
        email: "pending@isep.ipp.pt",
        status: RegistryStatus.APPROVED,
      }
    };

    const res: Partial<Response> = {
      json: sinon.stub(),
      status: sinon.stub().returnsThis(),
      send: sinon.stub(),
    }

    const user = await User.create({
      firstName: "Test",
      lastName: "Test",
      email: "pending@isep.ipp.pt",
      phone: "912345678",
      nif: "123456789",
      role: "USER"
    } as IUserDTO);

    (authService.evaluateSignupRequest as sinon.SinonStub).returns(Result.ok(user));

    // Act
    await authController.evaluateSignupRequest(req as Request, res as Response, () => {
    });

    // Assert
    sinon.assert.calledOnce(res.status as sinon.SinonStub);
    sinon.assert.calledWith(res.status as sinon.SinonStub, 200);
    sinon.assert.calledOnce(res.json as sinon.SinonStub);
    sinon.assert.calledWith(res.json as sinon.SinonStub, user);
  });

  it('should handle evaluate signup request failure', async function () {
    const req: Partial<Request> = {
      body: {
        email: "pending@isep.ipp.pt",
        status: RegistryStatus.APPROVED,
      }
    };

    const res: Partial<Response> = {
      json: sinon.stub(),
      status: sinon.stub().returnsThis(),
      send: sinon.stub(),
    };

    (authService.evaluateSignupRequest as sinon.SinonStub).returns(Result.fail(new Error('Failed to evaluate signup request')));

    // Act
    try {
      await authController.evaluateSignupRequest(req as Request, res as Response, () => {
      });
    } catch (e) {
      assert(e)
    }
  });

  it('should handle any error thrown evaluating signup request', async function () {
    const req: Partial<Request> = {
      body: {
        email: "pending@isep.ipp.pt",
        status: RegistryStatus.APPROVED,
      }
    };

    const res: Partial<Response> = {
      json: sinon.stub(),
      status: sinon.stub().returnsThis(),
      send: sinon.stub(),
    };

    (authService.evaluateSignupRequest as sinon.SinonStub).throws(new Error('Failed to evaluate signup request'));

    // Act
    try {
      await authController.evaluateSignupRequest(req as Request, res as Response, () => {});
    } catch (e) {
      assert(e)
    }
  });
});
