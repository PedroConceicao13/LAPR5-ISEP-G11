import { RobotNickname } from "../../../../src/domain/robot/robotNickname";
// @ts-ignore
import assert from "assert";

describe("Robot Nickname", () => {
  it("should create a valid robot nickname", () => {
    const robotNickname = RobotNickname.valueOf("Robot 1");
    assert(robotNickname.value === "Robot 1");
  });

  it("should create a valid robot nickname with leading and tailing spaces", () => {
    const robotNickname = RobotNickname.valueOf( "  Robot 1  ");
    assert(robotNickname.value === "Robot 1");
  });

  it("should fail to create a robot nickname with empty value", () => {
    assert.throws(() => RobotNickname.valueOf(""), Error);
  });

  it("should fail to create a robot nickname with only spaces", () => {
    assert.throws(() => RobotNickname.valueOf("   "), Error);
  });

  it("should fail to create a robot nickname with more than 30 characters", () => {
    assert.throws(() => RobotNickname.valueOf("a".repeat(31)), Error);
  });

  it("should fail to create a robot nickname with more than 30 characters with leading and tailing spaces", () => {
    assert.throws(() => RobotNickname.valueOf("   " + "a".repeat(31) + "   "), Error);
  });

  it("should fail to create a robot nickname from null value", () => {
    assert.throws(() => RobotNickname.valueOf(null), Error);
  });

  it("should fail to create a robot nickname from undefined value", () => {
    assert.throws(() => RobotNickname.valueOf(undefined), Error);
  });
});
