import assert from "assert";
import { LiftCode } from "../../../../src/domain/lift/liftCode";

describe("LiftCode", () => {
  it("should create a valid lift code", function() {
    const liftCode = LiftCode.valueOf("B1231");
    assert(liftCode.value === "B1231");
  });

  it("should create a valid lift code with leading and tailing spaces", function() {
    const liftCode = LiftCode.valueOf(" B1231 ");
    assert(liftCode.value === "B1231");
  });

  it("should fail when the lift code is empty", function() {
    assert.throws(() => {
      LiftCode.valueOf("");
    });
  });

  it("should fail when the lift code contains only spaces", function() {
    assert.throws(() => {
      LiftCode.valueOf("     ");
    });
  });

  it("should fail when the lift code is more than 5 characters long", function() {
    assert.throws(() => {
      LiftCode.valueOf("B12312");
    });
  });

  it("should fail when the lift code is null", function() {
    assert.throws(() => {
      LiftCode.valueOf(null);
    });
  });

  it("should fail when the lift code is undefined", function() {
    assert.throws(() => {
      LiftCode.valueOf(undefined);
    });
  });
});
