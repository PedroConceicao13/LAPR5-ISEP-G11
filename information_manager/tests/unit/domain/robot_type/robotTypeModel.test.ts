import { RobotTypeModel } from "../../../../src/domain/robot_type/robotTypeModel";
// @ts-ignore
import assert from "assert";

describe('RobotTypeModel', () => {
  it("should create a valid robot type model", function() {
    const robotTypeModel = RobotTypeModel.valueOf("model");
    assert(robotTypeModel.value === "model");
  });

  it("should create a valid robot type model with leading and tailing spaces", function() {
    const robotTypeModel = RobotTypeModel.valueOf(" model ");
    assert(robotTypeModel.value === "model");
  });

  it("should fail to create a robot type model with empty value", function() {
    assert.throws(() => RobotTypeModel.valueOf(""), Error);
  });

  it("should fail to create a robot type model with value longer than 100 characters", function() {
    assert.throws(() => RobotTypeModel.valueOf("a".repeat(101)), Error);
  });

  it("should fail to create a robot type model with null value", function() {
    assert.throws(() => RobotTypeModel.valueOf(null), Error);
  })

  it("should fail to create a robot type model with undefined value", function() {
    assert.throws(() => RobotTypeModel.valueOf(undefined), Error);
  });
});
