import {SignupRequest} from "../../../../src/domain/user/signupRequest";
// @ts-ignore
import assert from "assert";

describe('SignupRequest', async () => {
  it('should create a valid signup request', async () => {
    const signupRequest = await SignupRequest.create({
      firstName: 'John',
      lastName: 'Doe',
      email: 'peasent@isep.ipp.pt',
      phone: '923456789',
      nif: '123456789',
      password: 'P@ssw0rd123',
    });

    assert(signupRequest.isSuccess);
  });

  it('should create a valid signup request (values validations)', async () => {
    const firstName = 'John';
    const lastName = 'Doe';
    const email = 'peasent@isep.ipp.pt';
    const phone = '923456789';
    const nif = '123456789';
    const password = 'P@ssw0rd123';

    const signupRequestResult = await SignupRequest.create({
      firstName: firstName,
      lastName: lastName,
      email: email,
      phone: phone,
      nif: nif,
      password: password,
    });

    assert(signupRequestResult.isSuccess);

    const signupRequest = signupRequestResult.getValue();
    assert(signupRequest.id);
    assert(signupRequest.firstName === firstName);
    assert(signupRequest.lastName === lastName);
    assert(signupRequest.email === email);
    assert(signupRequest.phone === phone);
    assert(signupRequest.nif === nif);
    //assert(signupRequest.password.verifyPassword(password));
  });

  it('should throw an error if first name is null', async () => {
    const signupRequest = await SignupRequest.create({
      firstName: null,
      lastName: 'Doe',
      email: 'peasent@isep.ipp.pt',
      phone: '923456789',
      nif: '123456789',
      password: 'P@ssw0rd123',
    });

    assert(signupRequest.isFailure);
  });

  it('should throw an error if first name is undefined', async () => {
    const signupRequest = await SignupRequest.create({
      firstName: undefined,
      lastName: 'Doe',
      email: 'peasent@isep.ipp.pt',
      phone: '923456789',
      nif: '123456789',
      password: 'P@ssw0rd123',
    });

    assert(signupRequest.isFailure);
  });

  it('should throw an error if first name is empty', async () => {
    const signupRequest = await SignupRequest.create({
      firstName: '',
      lastName: 'Doe',
      email: 'peasent@isep.ipp.pt',
      phone: '923456789',
      nif: '123456789',
      password: 'P@ssw0rd123',
    });

    assert(signupRequest.isFailure);
  });

  it('should throw an error if first name is blank', async () => {
    const signupRequest = await SignupRequest.create({
      firstName: '    ',
      lastName: 'Doe',
      email: 'peasent@isep.ipp.pt',
      phone: '923456789',
      nif: '123456789',
      password: 'P@ssw0rd123',
    });

    assert(signupRequest.isFailure);
  });

  it('should throw an error if last name is null', async () => {
    const signupRequest = await SignupRequest.create({
      firstName: 'John',
      lastName: null,
      email: 'peasant@isep.ipp.pt',
      phone: '923456789',
      nif: '123456789',
      password: 'P@ssw0rd123',
    });

    assert(signupRequest.isFailure);
  });

  it('should throw an error if last name is undefined', async () => {
    const signupRequest = await SignupRequest.create({
      firstName: 'John',
      lastName: undefined,
      email: 'peasant@isep.ipp.pt',
      phone: '923456789',
      nif: '123456789',
      password: 'P@ssw0rd123',
    });

    assert(signupRequest.isFailure);
  });

  it('should throw an error if last name is empty', async () => {
    const signupRequest = await SignupRequest.create({
      firstName: 'John',
      lastName: '',
      email: 'peasant@isep.ipp.pt',
      phone: '923456789',
      nif: '123456789',
      password: 'P@ssw0rd123',
    });

    assert(signupRequest.isFailure);
  });

  it('should throw an error if last name is blank', async () => {
    const signupRequest = await SignupRequest.create({
      firstName: 'John',
      lastName: '    ',
      email: 'peasant@isep.ipp.pt',
      phone: '923456789',
      nif: '123456789',
      password: 'P@ssw0rd123',
    });

    assert(signupRequest.isFailure);
  });

  it('should throw an error if email is null', async () => {
    const signupRequest = await SignupRequest.create({
      firstName: 'John',
      lastName: 'Doe',
      email: null,
      phone: '923456789',
      nif: '123456789',
      password: 'P@ssw0rd123',
    });

    assert(signupRequest.isFailure);
  });

  it('should throw an error if email is undefined', async () => {
    const signupRequest = await SignupRequest.create({
      firstName: 'John',
      lastName: 'Doe',
      email: undefined,
      phone: '923456789',
      nif: '123456789',
      password: 'P@ssw0rd123',
    });

    assert(signupRequest.isFailure);
  });

  it('should throw an error if email is empty', async () => {
    const signupRequest = await SignupRequest.create({
      firstName: 'John',
      lastName: 'Doe',
      email: '',
      phone: '923456789',
      nif: '123456789',
      password: 'P@ssw0rd123',
    });

    assert(signupRequest.isFailure);
  });

  it('should throw an error if email is blank', async () => {
    const signupRequest = await SignupRequest.create({
      firstName: 'John',
      lastName: 'Doe',
      email: '    ',
      phone: '923456789',
      nif: '123456789',
      password: 'P@ssw0rd123',
    });

    assert(signupRequest.isFailure);
  });

  it('should throw an error if phone is null', async () => {
    const signupRequest = await SignupRequest.create({
      firstName: 'John',
      lastName: 'Doe',
      email: 'peasant@isep.ipp.pt',
      phone: null,
      nif: '123456789',
      password: 'P@ssw0rd123',
    });

    assert(signupRequest.isFailure);
  });

  it('should throw an error if phone is undefined', async () => {
    const signupRequest = await SignupRequest.create({
      firstName: 'John',
      lastName: 'Doe',
      email: 'peasant@isep.ipp.pt',
      phone: undefined,
      nif: '123456789',
      password: 'P@ssw0rd123',
    });

    assert(signupRequest.isFailure);
  });

  it('should throw an error if phone is empty', async () => {
    const signupRequest = await SignupRequest.create({
      firstName: 'John',
      lastName: 'Doe',
      email: 'peasant@isep.ipp.pt',
      phone: '',
      nif: '123456789',
      password: 'P@ssw0rd123',
    });

    assert(signupRequest.isFailure);
  });

  it('should throw an error if phone is blank', async () => {
    const signupRequest = await SignupRequest.create({
      firstName: 'John',
      lastName: 'Doe',
      email: 'peasant@isep.ipp.pt',
      phone: '    ',
      nif: '123456789',
      password: 'P@ssw0rd123',
    });

    assert(signupRequest.isFailure);
  });

  it('should throw an error if nif is null', async () => {
    const signupRequest = await SignupRequest.create({
      firstName: 'John',
      lastName: 'Doe',
      email: 'peasant@isep.ipp.pt',
      phone: '923456789',
      nif: null,
      password: 'P@ssw0rd123',
    });

    assert(signupRequest.isFailure);
  });

  it('should throw an error if nif is undefined', async () => {
    const signupRequest = await SignupRequest.create({
      firstName: 'John',
      lastName: 'Doe',
      email: 'peasant@isep.ipp.pt',
      phone: '923456789',
      nif: undefined,
      password: 'P@ssw0rd123',
    });

    assert(signupRequest.isFailure);
  });

  it('should throw an error if nif is empty', async () => {
    const signupRequest = await SignupRequest.create({
      firstName: 'John',
      lastName: 'Doe',
      email: 'peasant@isep.ipp.pt',
      phone: '923456789',
      nif: '',
      password: 'P@ssw0rd123',
    });

    assert(signupRequest.isFailure);
  });

  it('should throw an error if nif is blank', async () => {
    const signupRequest = await SignupRequest.create({
      firstName: 'John',
      lastName: 'Doe',
      email: 'peasant@isep.ipp.pt',
      phone: '923456789',
      nif: '    ',
      password: 'P@ssw0rd123',
    });

    assert(signupRequest.isFailure);
  });

  it('should throw an error if password is null', async () => {
    const signupRequest = await SignupRequest.create({
      firstName: 'John',
      lastName: 'Doe',
      email: 'peasant@isep.ipp.pt',
      phone: '923456789',
      nif: '123456789',
      password: null,
    });

    assert(signupRequest.isFailure);
  });

  it('should throw an error if password is undefined', async () => {
    const signupRequest = await SignupRequest.create({
      firstName: 'John',
      lastName: 'Doe',
      email: 'peasant@isep.ipp.pt',
      phone: '923456789',
      nif: '123456789',
      password: undefined,
    });

    assert(signupRequest.isFailure);
  });

  it('should throw an error if password is empty', async () => {
    const signupRequest = await SignupRequest.create({
      firstName: 'John',
      lastName: 'Doe',
      email: 'peasant@isep.ipp.pt',
      phone: '923456789',
      nif: '123456789',
      password: '',
    });

    assert(signupRequest.isFailure);
  });

  it('should throw an error if password is blank', async () => {
    const signupRequest = await SignupRequest.create({
      firstName: 'John',
      lastName: 'Doe',
      email: 'peasant@isep.ipp.pt',
      phone: '923456789',
      nif: '123456789',
      password: '    ',
    });

    assert(signupRequest.isFailure);
  });

  it('should fail if trying to create signup from null', async () => {
    const signupRequest = await SignupRequest.create(null);

    assert(signupRequest.isFailure);
  });

  it('should fail if trying to create signup from undefined', async () => {
    const signupRequest = await SignupRequest.create(undefined);

    assert(signupRequest.isFailure);
  });
});
