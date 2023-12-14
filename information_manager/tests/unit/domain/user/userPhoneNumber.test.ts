import { UserPhoneNumber } from "../../../../src/domain/user/userPhoneNumber";
// @ts-ignore
import assert from "assert";

describe('UserEmail', () => {
  it("should create a valid phone number with valid identifier", function() {
    const value = "+351912345678";

    const phoneNumber = UserPhoneNumber.valueOf(value);
    assert(phoneNumber.value === value);
  });

  it("should create a valid phone number with valid identifier and spaces", function() {
    const phoneNumber = UserPhoneNumber.valueOf("+351 912 345 678");
    assert(phoneNumber.value === "+351912345678");
  });

  it("should create a valid phone number without identifier", function() {
    const value = "912345678";

    const phoneNumber = UserPhoneNumber.valueOf(value);
    assert(phoneNumber.value === "912345678");
  });

  it("should create a phone number with spaces and no identifier", function() {
    const phoneNumber = UserPhoneNumber.valueOf("912 345 678");
    assert(phoneNumber.value === "912345678");
  });

  it("should not create a phone number with invalid identifier", function() {
    assert.throws(() => UserPhoneNumber.valueOf("+111912345678"));
  });

  it("should not create a phone number with invalid starting number", function() {
    assert.throws(() => UserPhoneNumber.valueOf("812345678"));
  });

  it("should not create a phone number with smaller length", function() {
    assert.throws(() => UserPhoneNumber.valueOf("91234567"));
  });

  it("should not create a phone number with bigger length", function() {
    assert.throws(() => UserPhoneNumber.valueOf("9123456789"));
  });

  it("should not create a phone number with null", function() {
    assert.throws(() => UserPhoneNumber.valueOf(null));
  });

  it("should not create a phone number with undefined", function() {
    assert.throws(() => UserPhoneNumber.valueOf(undefined));
  });

  it("should not create a phone number with empty string", function() {
    assert.throws(() => UserPhoneNumber.valueOf(""));
  });

  it("should not create a phone number with letters", function() {
    assert.throws(() => UserPhoneNumber.valueOf("91234567a"));
  });

  it("should not create a phone number with !", function() {
    assert.throws(() => UserPhoneNumber.valueOf("91234567!"));
  });

  it("should not create a phone number with ?", function() {
    assert.throws(() => UserPhoneNumber.valueOf("91234567?"));
  });

  it("should not create a phone number with @", function() {
    assert.throws(() => UserPhoneNumber.valueOf("91234567@"));
  });

  it("should not create a phone number with #", function() {
    assert.throws(() => UserPhoneNumber.valueOf("91234567#"));
  });

  it("should not create a phone number with $", function() {
    assert.throws(() => UserPhoneNumber.valueOf("91234567$"));
  });

  it("should not create a phone number with %", function() {
    assert.throws(() => UserPhoneNumber.valueOf("91234567%"));
  });

  it("should not create a phone number with &", function() {
    assert.throws(() => UserPhoneNumber.valueOf("91234567&"));
  });

  it("should not create a phone number with *", function() {
    assert.throws(() => UserPhoneNumber.valueOf("91234567*"));
  });

  it("should not create a phone number with (", function() {
    assert.throws(() => UserPhoneNumber.valueOf("91234567("));
  });

  it("should not create a phone number with )", function() {
    assert.throws(() => UserPhoneNumber.valueOf("91234567)"));
  });

  it("should not create a phone number with -", function() {
    assert.throws(() => UserPhoneNumber.valueOf("91234567-"));
  });
});
