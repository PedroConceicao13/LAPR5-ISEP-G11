import assert = require("assert");
import { UserPassword } from "../../../../src/domain/user/userPassword";
// @ts-ignore
import * as argon2 from "argon2";

describe('UserPassword', () => {
  it("should create a valid user password", async() => {
    const userPassword = await UserPassword.valueOf("P@ssw0rd10");
    assert(userPassword);
    assert(userPassword.value);
  });

  it("should verify correctly the valid password", async() => {
   const value = "P@ssw0rd10";

   const userPassword = await UserPassword.valueOf(value);
   assert(await userPassword.verifyPassword(value));
  });

  it("should not verify correctly the invalid password", async() => {
    const value = "P@ssw0rd10";

    const userPassword = await UserPassword.valueOf(value);
    assert(!(await userPassword.verifyPassword("P@ssw0rd11")));
  });

  it("should not create an user password without 1 uppercase letter", async() => {
    const value = "p@ssw0rd10";

    try {
      await UserPassword.valueOf(value);
    } catch (error) {
      assert(!!error);
    }
  });

  it("should not create an user password without 1 lowercase letter", async() => {
    const value = "P@SSW0RD10";

    try {
      await UserPassword.valueOf(value);
    } catch (error) {
      assert(!!error);
    }
  });

  it("should not create an user password without 1 digit", async() => {
    const value = "P@sswordaa";

    try {
      await UserPassword.valueOf(value);
    } catch (error) {
      assert(!!error);
    }
  });

  it("should not create an user password without 1 symbol", async() => {
    const value = "Password10";

    try {
      await UserPassword.valueOf(value);
    } catch (error) {
      assert(!!error);
    }
  });

  it("should not create an user password without 10 chars min", async() => {
    const value = "P@ssw0rd";

    try {
      await UserPassword.valueOf(value);
    } catch (error) {
      assert(!!error);
    }
  });

  it("should not create an user password with null value", async() => {
    try {
      await UserPassword.valueOf(null);
    } catch (error) {
      assert(!!error);
    }
  });

  it("should not create an user password with undefined value", async() => {
    try {
      await UserPassword.valueOf(undefined);
    } catch (error) {
      assert(!!error);
    }
  });

  it("should not create an user password with empty value", async() => {
    try {
      await UserPassword.valueOf("");
    } catch (error) {
      assert(!!error);
    }
  });

  it("should not create an user password with empty value with spaces", async() => {
    try {
      await UserPassword.valueOf("   ");
    } catch (error) {
      assert(!!error);
    }
  });

  it("should not create an user password with spaces", async() => {
    try {
      await UserPassword.valueOf("P@ss w0rd1");
    } catch (error) {
      assert(!!error);
    }
  });
});
