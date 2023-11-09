// @ts-ignore
import assert from "assert";
import { Description } from "../../../../src/domain/value_objects/description";

describe("Description", () => {
  it("should create a valid floor description", function() {
    const floorDescription = Description.valueOf("description");
    assert(floorDescription.value === "description");
  });

  it("should create a valid floor description with leading and tailing spaces", function() {
    const floorDescription = Description.valueOf(" description ");
    assert(floorDescription.value === "description");
  });

  it("should create a valid empty description", function() {
    const emptyDescription = Description.valueOf("");
    assert(emptyDescription.value === "");
  });

  it("should create a valid empty description with only spaces", function() {
    const emptyDescription = Description.valueOf("  ");
    assert(emptyDescription.value === "");
  });

  it("should create valid empty description null", function() {
    const description = Description.valueOf(null);
    assert(description.value === "");
  });

  it("should create valid empty description from undefined", function() {
    const description = Description.valueOf(undefined);
    assert(description.value === "");
  });

  it("should fail if description is longer than 250 characters", function() {
    assert.throws(() => Description.valueOf("a".repeat(251)));
  });
});
