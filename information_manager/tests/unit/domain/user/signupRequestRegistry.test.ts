import {SignupRequestRegistry} from "../../../../src/domain/user/signupRequestRegistry";
import {RegistryStatus} from "../../../../src/domain/user/registryStatus";
// @ts-ignore
import assert from "assert";

describe('SignupRequestRegistry', async () => {
  it('should create a valid APPROVED signup request registry', function () {
    const signupRequestRegistryResult = SignupRequestRegistry.create({
      firstName: 'John',
      lastName: 'Doe',
      email: 'peasent@isep.ipp.pt',
      reason: 'Data is valid',
      status: RegistryStatus.APPROVED
    });

    assert(signupRequestRegistryResult.isSuccess);
    const signupRequestRegistry = signupRequestRegistryResult.getValue();
    assert(signupRequestRegistry.id);
    assert(signupRequestRegistry.firstName === 'John');
    assert(signupRequestRegistry.lastName === 'Doe');
    assert(signupRequestRegistry.email === 'peasent@isep.ipp.pt');
    assert(signupRequestRegistry.reason === 'Data is valid');
    assert(signupRequestRegistry.status === RegistryStatus.APPROVED)
  });

  it('should create a valid REJECTED signup request registry', function () {
    const signupRequestRegistry = SignupRequestRegistry.create({
      firstName: 'John',
      lastName: 'Doe',
      email: 'peasent@isep.ipp.pt',
      reason: 'This guy is not allowed',
      status: RegistryStatus.REJECTED
    });

    assert(signupRequestRegistry.isSuccess);
    const signupRequestRegistryResult = signupRequestRegistry.getValue();
    assert(signupRequestRegistryResult.id);
    assert(signupRequestRegistryResult.firstName === 'John');
    assert(signupRequestRegistryResult.lastName === 'Doe');
    assert(signupRequestRegistryResult.email === 'peasent@isep.ipp.pt');
    assert(signupRequestRegistryResult.reason === 'This guy is not allowed');
    assert(signupRequestRegistryResult.status === RegistryStatus.REJECTED)
  });

  it('should not create a signup request registry from null', function () {
    const signupRequestRegistry = SignupRequestRegistry.create(null);

    assert(signupRequestRegistry.isFailure);
  });

  it('should not create a signup request registry from undefined', function () {
    const signupRequestRegistry = SignupRequestRegistry.create(undefined);

    assert(signupRequestRegistry.isFailure);
  });

  it('should not create a signup request registry with null firstName', function () {
    const signupRequestRegistryResult = SignupRequestRegistry.create({
      firstName: null,
      lastName: 'Doe',
      email: 'peasent@isep.ipp.pt',
      reason: 'Data is valid',
      status: RegistryStatus.APPROVED
    });

    assert(signupRequestRegistryResult.isFailure);
  });

  it('should not create a signup request registry with undefined firstName', function () {
    const signupRequestRegistryResult = SignupRequestRegistry.create({
      firstName: undefined,
      lastName: 'Doe',
      email: 'peasent@isep.ipp.pt',
      reason: 'Data is valid',
      status: RegistryStatus.APPROVED
    });

    assert(signupRequestRegistryResult.isFailure);
  });

  it('should not create a signup request registry with empty firstName', function () {
    const signupRequestRegistryResult = SignupRequestRegistry.create({
      firstName: "",
      lastName: 'Doe',
      email: 'peasent@isep.ipp.pt',
      reason: 'Data is valid',
      status: RegistryStatus.APPROVED
    });

    assert(signupRequestRegistryResult.isFailure);
  });

  it('should not create a signup request registry with blank firstName', function () {
    const signupRequestRegistryResult = SignupRequestRegistry.create({
      firstName: "    ",
      lastName: 'Doe',
      email: 'peasent@isep.ipp.pt',
      reason: 'Data is valid',
      status: RegistryStatus.APPROVED
    });

    assert(signupRequestRegistryResult.isFailure);
  });

  it('should not create a signup request registry with null lastName', function () {
    const signupRequestRegistryResult = SignupRequestRegistry.create({
      firstName: 'John',
      lastName: null,
      email: 'peasant@isep.ipp.pt',
      reason: 'Data is valid',
      status: RegistryStatus.APPROVED
    });

    assert(signupRequestRegistryResult.isFailure);
  });

  it('should not create a signup request registry with undefined lastName', function () {
    const signupRequestRegistryResult = SignupRequestRegistry.create({
      firstName: 'John',
      lastName: undefined,
      email: 'peasant@isep.ipp.pt',
      reason: 'Data is valid',
      status: RegistryStatus.APPROVED
    });

    assert(signupRequestRegistryResult.isFailure);
  });

  it('should not create a signup request registry with empty lastName', function () {
    const signupRequestRegistryResult = SignupRequestRegistry.create({
      firstName: 'John',
      lastName: '',
      email: 'peasant@isep.ipp.pt',
      reason: 'Data is valid',
      status: RegistryStatus.APPROVED
    });

    assert(signupRequestRegistryResult.isFailure);
  });

  it('should not create a signup request registry with blank lastName', function () {
    const signupRequestRegistryResult = SignupRequestRegistry.create({
      firstName: 'John',
      lastName: '    ',
      email: 'peasant@isep.ipp.pt',
      reason: 'Data is valid',
      status: RegistryStatus.APPROVED
    });

    assert(signupRequestRegistryResult.isFailure);
  });

  it('should not create a signup request registry with null email', function () {
    const signupRequestRegistryResult = SignupRequestRegistry.create({
      firstName: 'John',
      lastName: 'Doe',
      email: null,
      reason: 'Data is valid',
      status: RegistryStatus.APPROVED
    });

    assert(signupRequestRegistryResult.isFailure);
  });

  it('should not create a signup request registry with undefined email', function () {
    const signupRequestRegistryResult = SignupRequestRegistry.create({
      firstName: 'John',
      lastName: 'Doe',
      email: undefined,
      reason: 'Data is valid',
      status: RegistryStatus.APPROVED
    });

    assert(signupRequestRegistryResult.isFailure);
  });

  it('should not create a signup request registry with empty email', function () {
    const signupRequestRegistryResult = SignupRequestRegistry.create({
      firstName: 'John',
      lastName: 'Doe',
      email: "",
      reason: 'Data is valid',
      status: RegistryStatus.APPROVED
    });

    assert(signupRequestRegistryResult.isFailure);
  });

  it('should not create a signup request registry with blank email', function () {
    const signupRequestRegistryResult = SignupRequestRegistry.create({
      firstName: 'John',
      lastName: 'Doe',
      email: "    ",
      reason: 'Data is valid',
      status: RegistryStatus.APPROVED
    });

    assert(signupRequestRegistryResult.isFailure);
  });

  it('should not create a signup request registry with null reason', function () {
    const signupRequestRegistryResult = SignupRequestRegistry.create({
      firstName: 'John',
      lastName: 'Doe',
      email: 'peasant@isep.ipp.pt',
      reason: null,
      status: RegistryStatus.APPROVED
    });

    assert(signupRequestRegistryResult.isFailure);
  });

  it('should not create a signup request registry with undefined reason', function () {
    const signupRequestRegistryResult = SignupRequestRegistry.create({
      firstName: 'John',
      lastName: 'Doe',
      email: 'peasant@isep.ipp.pt',
      reason: undefined,
      status: RegistryStatus.APPROVED
    });

    assert(signupRequestRegistryResult.isFailure);
  });

  it('should not create a signup request registry with empty reason', function () {
    const signupRequestRegistryResult = SignupRequestRegistry.create({
      firstName: 'John',
      lastName: 'Doe',
      email: 'peasant@isep.ipp.pt',
      reason: '',
      status: RegistryStatus.APPROVED
    });

    assert(signupRequestRegistryResult.isFailure);
  });

  it('should not create a signup request registry with blank reason', function () {
    const signupRequestRegistryResult = SignupRequestRegistry.create({
      firstName: 'John',
      lastName: 'Doe',
      email: 'peasant@isep.ipp.pt',
      reason: '    ',
      status: RegistryStatus.APPROVED
    });

    assert(signupRequestRegistryResult.isFailure);
  });

  it('should not create a signup request registry with null status', function () {
    const signupRequestRegistryResult = SignupRequestRegistry.create({
      firstName: 'John',
      lastName: 'Doe',
      email: 'peasant@isep.ipp.pt',
      reason: 'Data is valid',
      status: null
    });

    assert(signupRequestRegistryResult.isFailure);
  });
});
