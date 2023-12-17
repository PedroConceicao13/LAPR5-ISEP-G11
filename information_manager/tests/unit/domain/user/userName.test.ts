import {UserName} from "../../../../src/domain/user/userName";
// @ts-ignore
import assert from "assert";

describe('UserName', () => {
  it('should create a valid name', () => {
    const firstName = 'John';
    const lastName = 'Doe';

    const name = UserName.valueOf(firstName, lastName);
    assert(name.firstName === firstName);
    assert(name.lastName === lastName);
  });

  it('should throw an error if firstName is empty', () => {
    const firstName = '';
    const lastName = 'Doe';

    assert.throws(() => UserName.valueOf(firstName, lastName));
  });

  it('should throw an error if firstName is blank', () => {
    const firstName = '    ';
    const lastName = 'Doe';

    assert.throws(() => UserName.valueOf(firstName, lastName));
  });

  it('should throw an error if firstName is null', () => {
    const firstName = null;
    const lastName = 'Doe';

    assert.throws(() => UserName.valueOf(firstName, lastName));
  });

  it('should throw an error if firstName is undefined', () => {
    const firstName = undefined;
    const lastName = 'Doe';

    assert.throws(() => UserName.valueOf(firstName, lastName));
  });

  it('should throw an error if lastName is empty', () => {
    const firstName = 'John';
    const lastName = '';

    assert.throws(() => UserName.valueOf(firstName, lastName));
  });

  it('should throw an error if lastName is blank', () => {
    const firstName = 'John';
    const lastName = '    ';

    assert.throws(() => UserName.valueOf(firstName, lastName));
  });

  it('should throw an error if lastName is null', () => {
    const firstName = 'John';
    const lastName = null;

    assert.throws(() => UserName.valueOf(firstName, lastName));
  });

  it('should throw an error if lastName is undefined', () => {
    const firstName = 'John';
    const lastName = undefined;

    assert.throws(() => UserName.valueOf(firstName, lastName));
  });
});
