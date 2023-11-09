import { BuildingName } from "../../../../src/domain/building/buildingName";
// @ts-ignore
import assert from "assert";

describe("BuildingName", function() {
  it("should create a valid building name", function() {
    const buildingName = BuildingName.valueOf("Building 1");
    assert(buildingName.value === "Building 1");
  });

  it("should create a valid building name with leading and tailing spaces", function() {
    const buildingName = BuildingName.valueOf(" Building 1 ");
    assert(buildingName.value === "Building 1");
  });

  it("should create a valid empty building name", function() {
    const buildingName = BuildingName.valueOf("");
    assert(buildingName.value === "");
  });

  it("should create a valid empty building name with only spaces", function() {
    const buildingName = BuildingName.valueOf("  ");
    assert(buildingName.value === "");
  });

  it("should fail when building name is longer than 50 characters", function() {
    assert.throws(() => BuildingName.valueOf("a".repeat(51)), Error);
  });

  it("should fail when building name is not alphanumeric", function() {
    assert.throws(() => BuildingName.valueOf("Building 1!"), Error);
  });

  it("should create a valid empty building name from null", function() {
    const buildingName = BuildingName.valueOf(null);
    assert(buildingName.value === "");
  });

  it("should create a valid empty building name from undefined", function() {
    const buildingName = BuildingName.valueOf(undefined);
    assert(buildingName.value === "");
  });
});
