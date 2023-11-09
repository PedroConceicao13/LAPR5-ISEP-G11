// @ts-ignore
import assert from "assert";
import { LiftModel } from "../../../../src/domain/lift/liftModel";

describe("LiftModel", () => {
  it("should create a valid lift", function() {
    const liftModel = LiftModel.valueOf("model");
    assert(liftModel.value === "model");
  });

  it("should create a valid lift model with leading and tailing spaces", function() {
    const liftModel = LiftModel.valueOf(" model ");
    assert(liftModel.value === "model");
  });

  it("should create a valid empty lift model", function() {
    const liftModel = LiftModel.valueOf("");
    assert(liftModel.value === "");
  });

  it("should create a valid empty lift model containing only spaces", function() {
    const liftModel = LiftModel.valueOf("  ");
    assert(liftModel.value === "");
  });

  it("should fail when lift model longer than 50 characters", function() {
    assert.throws(() => LiftModel.valueOf("a".repeat(51)));
  });

  it("should create valid empty lift model from null", function() {
    const liftModel = LiftModel.valueOf(null);
    assert(liftModel.value === "");
  });

  it("should create valid empty lift model from undefined", function() {
    const liftModel = LiftModel.valueOf(undefined);
    assert(liftModel.value === "");
  });
});
