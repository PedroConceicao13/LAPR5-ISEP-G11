import { LiftSerialNumber } from "../../../../src/domain/lift/liftSerialNumber";
// @ts-ignore
import assert from "assert";

describe("LiftSerialNumber", () => {
  it("should return a valid serial number", async () => {
    const serialNumber = LiftSerialNumber.valueOf("1234567890");
    assert(serialNumber.value === "1234567890");
  });

  it("should create a valid serial number with leading and tailing spaces", async () => {
    const serialNumber = LiftSerialNumber.valueOf(" 1234567890 ");
    assert(serialNumber.value === "1234567890");
  });

  it("should create a valid empty serial number", async () => {
    const serialNumber = LiftSerialNumber.valueOf("");
    assert(serialNumber.value === "");
  });

  it("should create a valid empty serial number containing only spaces", function() {
    const serialNumber = LiftSerialNumber.valueOf(" ");
    assert(serialNumber.value === "");
  });

  it("should fail when the serial number contains spaces", function() {
    assert.throws(() => LiftSerialNumber.valueOf("123 456"));
  });

  it("should fail when the serial number has more than 50 characters", async () => {
    assert.throws(() => LiftSerialNumber.valueOf("a".repeat(51)));
  });

  it("should create valid empty serial number from null", async () => {
    const serialNumber = LiftSerialNumber.valueOf(null);
    assert(serialNumber.value === "");
  });

  it("should create valid empty serial number from undefined", async () => {
    const serialNumber = LiftSerialNumber.valueOf(undefined);
    assert(serialNumber.value === "");
  });
});
