import { RobotTypeBrand } from "../../../../src/domain/robot_type/robotTypeBrand";
// @ts-ignore
import assert from "assert";

describe('RobotTypeBrand', () => {
  it("should create a valid robot type brand", function() {
    const robotTypeBrand = RobotTypeBrand.valueOf("Robot Type Brand");
    assert(robotTypeBrand.value === "Robot Type Brand");
  });

  it("should create a valid robot type brand with leading and tailing spaces", function() {
    const robotTypeBrand = RobotTypeBrand.valueOf(" Robot Type Brand ");
    assert(robotTypeBrand.value === "Robot Type Brand");
  });

  it("should fail when creating a robot type brand with more than 50 characters", function() {
    assert.throws(() => {
      RobotTypeBrand.valueOf("a".repeat(51));
    });
  });

  it("should fail when creating a robot type brand with empty value", function() {
    assert.throws(() => {
      RobotTypeBrand.valueOf("");
    });
  });

  it("should fail when creating a robot type brand with only spaces", function() {
    assert.throws(() => {
      RobotTypeBrand.valueOf(" ".repeat(10));
    });
  });

  it("should fail when creating a robot type brand with null value", function() {
    assert.throws(() => {
      RobotTypeBrand.valueOf(null);
    });
  });

  it("should fail when creating a robot type brand with undefined value", function() {
    assert.throws(() => {
      RobotTypeBrand.valueOf(undefined);
    });
  });
});
