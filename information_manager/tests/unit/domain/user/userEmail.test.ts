import { UserEmail } from "../../../../src/domain/user/userEmail";
// @ts-ignore
import assert from "assert";

describe('UserEmail', () => {
  it('should create a valid email', () => {
    const value = 'email@isep.ipp.pt';

    const email = UserEmail.valueOf(value);
    assert(email.value === value);
  });

  it('should not create a valid email with non email string', () => {
    assert.throws(() => UserEmail.valueOf('email'));
  });

  it('should throw an error if email is invalid', () => {
    const value = 'email@isep';

    assert.throws(() => UserEmail.valueOf(value));
  });

  it('should throw an error if email is empty', () => {
    const value = '';

    assert.throws(() => UserEmail.valueOf(value));
  });

  it('should throw an error if email is null', () => {
    const value = null;

    assert.throws(() => UserEmail.valueOf(value));
  });

  it('should throw an error if email is undefined', () => {
    const value = undefined;

    assert.throws(() => UserEmail.valueOf(value));
  });
});
