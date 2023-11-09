import { BuildingDescription } from "../../../../src/domain/building/buildingDescription";
// @ts-ignore
import assert from "assert";

describe('BuildingDescription', () => {
  it("should create a valid description", function() {
    const buildingDescription = BuildingDescription.valueOf("This is a sample building description");
    assert(buildingDescription.value === "This is a sample building description");
  });

  it("should create a valid description with leading and trailing spaces", function() {
    const buildingDescription = BuildingDescription.valueOf(" This is a sample building description ");
    assert(buildingDescription.value === "This is a sample building description");
  });

  it("should create a valid empty description", function() {
    const buildingDescription = BuildingDescription.valueOf("");
    assert(buildingDescription.value === "");
  });

  it("should create a valid description with spaces", function() {
    const buildingDescription = BuildingDescription.valueOf(" ");
    assert(buildingDescription.value === "");
  });

  it("should fail when description is more than 255 characters long", function() {
    assert.throws(() => BuildingDescription.valueOf("a".repeat(256)));
  });

  it("should create valid empty description from null", function() {
    const buildingDescription = BuildingDescription.valueOf(null);
    assert(buildingDescription.value === "");
  });

  it("should create valid empty description from undefined", function() {
    const buildingDescription = BuildingDescription.valueOf(undefined);
    assert(buildingDescription.value === "");
  });
});
