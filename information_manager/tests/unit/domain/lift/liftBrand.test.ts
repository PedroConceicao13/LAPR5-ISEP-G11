import { LiftBrand } from "../../../../src/domain/lift/liftBrand";
// @ts-ignore
import assert from "assert";

describe("LiftBrand", () => {
  it("should create a valid lift brand", function() {
    const liftBrand = LiftBrand.valueOf("brand");
    assert(liftBrand.value === "brand");
  });

  it("should create a valid lift brand with leading and tailing spaces", function() {
    const liftBrand = LiftBrand.valueOf(" brand ");
    assert(liftBrand.value === "brand");
  });

  it("should create a valid empty lift brand", function() {
    const liftBrand = LiftBrand.valueOf("");
    assert(liftBrand.value === "");
  });

  it("should create a valid lift brand containing only spaces", function() {
    const liftBrand = LiftBrand.valueOf(" ");
    assert(liftBrand.value === "");
  });

  it("should fail when lift brand longer than 50 characters", function() {
    assert.throws(() => LiftBrand.valueOf("a".repeat(51)));
  });

  it("should create valid empty lift brand from null", function() {
    const liftBrand = LiftBrand.valueOf(null);
    assert(liftBrand.value === "");
  });

  it("should create valid empty lift brand from undefined", function() {
    const liftBrand = LiftBrand.valueOf(undefined);
    assert(liftBrand.value === "");
  });
});
