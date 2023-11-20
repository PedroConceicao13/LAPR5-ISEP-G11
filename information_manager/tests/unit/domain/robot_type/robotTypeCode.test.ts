import { RobotTypeCode } from "../../../../src/domain/robot_type/robotTypeCode";
// @ts-ignore
import assert from "assert";

describe('RobotTypeCode', () => {
  it("should create a valid robot type code", function() {
    const robotTypeCode = RobotTypeCode.valueOf("code");
    assert(robotTypeCode.value === "code");
  });

  it("should create a valid robot type code with leading and trailing spaces", function() {
    const robotTypeCode = RobotTypeCode.valueOf(" code ");
    assert(robotTypeCode.value === "code");
  });

  it("should fail to create a robot type code with an empty string", function() {
    assert.throws(() => RobotTypeCode.valueOf(""), Error);
  });

  it("should fail to create a robot type code with a string with only spaces", function() {
    assert.throws(() => RobotTypeCode.valueOf(" "), Error);
  });

  it("should fail to create a robot type code with length too long", function() {
    assert.throws(() => RobotTypeCode.valueOf("a".repeat(26)), Error);
  });

  it("should fail to create a robot type code with a string with special characters", function() {
    assert.throws(() => RobotTypeCode.valueOf("code!"), Error);
  });

  it("should fail to create a robot type code with a string with spaces in the middle", function() {
    assert.throws(() => RobotTypeCode.valueOf("co de"), Error);
  });

  it("should fail to create a robot type code with a null value", function() {
    assert.throws(() => RobotTypeCode.valueOf(null), Error);
  });

  it("should fail to create a robot type code with an undefined value", function() {
    assert.throws(() => RobotTypeCode.valueOf(undefined), Error);
  });
});
