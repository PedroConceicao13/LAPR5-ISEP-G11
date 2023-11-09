import { BuildingCode } from "../../../../src/domain/building/buildingCode";
// @ts-ignore
import assert from "assert";

describe('BuildingCode', () => {
  it("should create a valid building code with length 1", function() {
    const buildingCode = BuildingCode.valueOf("B");
    assert(buildingCode.value == "B");
  });

  it("should create a valid building code with length 5", function() {
    const buildingCode = BuildingCode.valueOf("B1234");
    assert(buildingCode.value == "B1234");
  });

  it("should create a valid building code with length 5 and leading and tailing spaces", function() {
    const buildingCode = BuildingCode.valueOf("    B1234    ");
    assert(buildingCode.value == "B1234");
  });

  it("should fail when building code is more than 5 characters long", function() {
    assert.throws(() => {
      BuildingCode.valueOf("B12345");
    });
  });

  it("should fail when building code is empty", function() {
    assert.throws(() => {
      BuildingCode.valueOf("");
    });
  });

  it("should fail when building code is null", function() {
    assert.throws(() => {
      BuildingCode.valueOf(null);
    });
  });

  it("should fail when building code is undefined", function() {
    assert.throws(() => {
      BuildingCode.valueOf(undefined);
    });
  });

  it("should fail when building code contains special characters", function() {
    assert.throws(() => {
      BuildingCode.valueOf("B123!");
    });
  });

  it("should fail when building code contains only spaces", function() {
    assert.throws(() => {
      BuildingCode.valueOf("     ");
    });
  });
});
