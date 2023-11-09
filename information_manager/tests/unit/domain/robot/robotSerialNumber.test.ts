// @ts-ignore
import assert from "assert";
import { RobotSerialNumber } from "../../../../src/domain/robot/robotSerialNumber";

describe("RobotSerialNumber", () => {
  it("should return a valid serial number", async () => {
    const serialNumber = RobotSerialNumber.valueOf("1234567890");
    assert(serialNumber.value === "1234567890");
  });

  it("should create a valid serial number with leading and tailing spaces", async () => {
    const serialNumber = RobotSerialNumber.valueOf(" 1234567890 ");
    assert(serialNumber.value === "1234567890");
  });

  it("should fail to create a serial number from empty", async () => {
    assert.throws(() => RobotSerialNumber.valueOf(""));
  });

  it("should fail to create a serial number from only spaces", function() {
    assert.throws(() => RobotSerialNumber.valueOf("  "));
  });

  it("should fail when the serial number contains spaces", function() {
    assert.throws(() => RobotSerialNumber.valueOf("123 456"));
  });

  it("should fail when the serial number has more than 50 characters", async () => {
    assert.throws(() => RobotSerialNumber.valueOf("a".repeat(51)));
  });

  it("should fail to create a serial number from null", async () => {
    assert.throws(() => RobotSerialNumber.valueOf(null));
  });

  it("should fail to create a serial number from undefined", async () => {
    assert.throws(() => RobotSerialNumber.valueOf(undefined));
  });
});
