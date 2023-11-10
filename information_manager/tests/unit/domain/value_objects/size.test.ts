import { Size } from "../../../../src/domain/value_objects/size";
// @ts-ignore
import assert from "assert";

describe ('Size', () => {
  it("should create a valid size", function() {
    const value = 20;
    const size = Size.valueOf(value);
    assert(size.value === value);
  });

  it("should fail when size is negative", function() {
    assert.throws(() => Size.valueOf(-20));
  });

  it("should fail when size is zero", function() {
    assert.throws(() => Size.valueOf(0));
  });

  it("should fail when size is NaN", function() {
    assert.throws(() => Size.valueOf(NaN));
  });

  it("should fail when size is null", function() {
    assert.throws(() => Size.valueOf(null));
  });

  it("should fail when size is undefined", function() {
    assert.throws(() => Size.valueOf(undefined));
  });
});
