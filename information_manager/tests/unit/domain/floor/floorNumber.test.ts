import { FloorNumber } from "../../../../src/domain/floor/floorNumber";
import assert from "assert";

describe("FloorNumber", () => {
  it("should create a valid positive floor number", function() {
    const floorNumber = FloorNumber.valueOf(3);
    assert(floorNumber.value === 3);
  });

  it("should create a valid negative floor number", function() {
    const floorNumber = FloorNumber.valueOf(-3);
    assert(floorNumber.value === -3);
  });

  it("should create a valid floor number 0", function() {
    const floorNumber = FloorNumber.valueOf(0);
    assert(floorNumber.value === 0);
  });

  it("should throw an error when the floor number is not a number", function() {
    assert.throws(() => FloorNumber.valueOf(NaN));
  });

  it("should throw an error when the floor number is not an integer", function() {
    assert.throws(() => FloorNumber.valueOf(3.5));
  })

  it("should throw an error when the floor number is null", function() {
    assert.throws(() => FloorNumber.valueOf(null));
  });

  it("should throw an error when the floor number is undefined", function() {
    assert.throws(() => FloorNumber.valueOf(undefined));
  });
});
