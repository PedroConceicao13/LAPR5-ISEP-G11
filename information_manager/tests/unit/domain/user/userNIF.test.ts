// @ts-ignore
import assert from "assert";
import { UserNIF } from "../../../../src/domain/user/userNIF";

describe("UserNIF", () => {
  it("should create a valid nif with prefix 1", function() {
    const value = "123456789";

    const nif = UserNIF.valueOf(value);
    assert(nif.value === value);
  });

  it("should create a valid nif with prefix 2", function() {
    const value = "223456789";

    const nif = UserNIF.valueOf(value);
    assert(nif.value === value);
  });

  it("should create a valid nif with prefix 3", function() {
    const value = "323456789";

    const nif = UserNIF.valueOf(value);
    assert(nif.value === value);
  });

  it("should create a valid nif with prefix 45", function() {
    const value = "453456789";

    const nif = UserNIF.valueOf(value);
    assert(nif.value === value);
  });

  it("should not create a nif from null", function() {
    assert.throws(() => UserNIF.valueOf(null));
  });

  it("should not create a nif from undefined", function() {
    assert.throws(() => UserNIF.valueOf(undefined));
  });

  it("should not create a nif from empty string", function() {
    assert.throws(() => UserNIF.valueOf(""));
  });

  it("should not create a nif from blank (only spaces)", function() {
    assert.throws(() => UserNIF.valueOf("   "));
  });

  it("should not create a valid nif from letters", function() {
    assert.throws(() => UserNIF.valueOf("nif"));
  });

  it("should not create a valid nif with less than 9 digits", function() {
    assert.throws(() => UserNIF.valueOf("12345678"));
  });

  it("should not create a valid nif with more than 9 digits", function() {
    assert.throws(() => UserNIF.valueOf("1234567890"));
  });
});
