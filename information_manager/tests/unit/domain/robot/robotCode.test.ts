import { RobotCode } from "../../../../src/domain/robot/robotCode";
// @ts-ignore
import assert from "assert";

describe('RobotCode', () => {
  it("should create valid a robot code", function() {
    const robotCode = RobotCode.valueOf("robotCode");
    assert(robotCode.value === "robotCode");
  });

  it("should create valid a robot code with leading and tailing spaces", function() {
    const robotCode = RobotCode.valueOf("  robotCode  ");
    assert(robotCode.value === "robotCode");
  });

  it("should fail to create a robot code with empty value", function() {
    assert.throws(() => RobotCode.valueOf(""), Error);
  });

  it("should fail to create a robot code with only spaces", function() {
    assert.throws(() => RobotCode.valueOf("   "), Error);
  });

  it("should fail to create a robot code with more than 30 characters", function() {
    assert.throws(() => RobotCode.valueOf("a".repeat(31)), Error);
  });

  it("should fail to create a robot code with null value", function() {
    assert.throws(() => RobotCode.valueOf(null), Error);
  });

  it("should fail to create a robot code with undefined value", function() {
    assert.throws(() => RobotCode.valueOf(undefined), Error);
  });
});
