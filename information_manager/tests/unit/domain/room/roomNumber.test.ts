// @ts-ignore
import assert from "assert";
import { RoomNumber } from "../../../../src/domain/room/roomNumber";

describe('RoomNumber', () => {
  it("should create a valid room number", function() {
    const roomNumber = RoomNumber.valueOf("123");
    assert(roomNumber.value === "123");
  });

  it("should create a valid room number with leading and tailing spaces", function() {
    const roomNumber = RoomNumber.valueOf("  123  ");
    assert(roomNumber.value === "123");
  });

  it("should fail when room number is empty", function() {
    assert.throws(() => RoomNumber.valueOf(""));
  });

  it("should fail when room number is empty with spaces", function() {
    assert.throws(() => RoomNumber.valueOf("   "));
  });

  it("should fail when room number is more than 50 characters long", function() {
    assert.throws(() => RoomNumber.valueOf("a".repeat(51)));
  });

  it("should fail when room number is null", function() {
    assert.throws(() => RoomNumber.valueOf(null));
  });

  it("should fail when room number is undefined", function() {
    assert.throws(() => RoomNumber.valueOf(undefined));
  });

  it("should fail when room number contains special characters", function() {
    assert.throws(() => RoomNumber.valueOf("123!"));
  });
});
