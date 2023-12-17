import { User } from "../../../../src/domain/user/user";
import { UserRole } from "../../../../src/domain/user/userRole";
import { IUserDTO } from "../../../../src/dto/IUserDTO";
// @ts-ignore
import assert from "assert";

describe("User", () => {
  it("should create a valid administrator", async () => {
    const user = await User.create({
      firstName: "Administrator",
      lastName: "Administrator",
      email: "admin@isep.ipp.pt",
      phone: "912345678",
      password: "P@ssw0rd10",
      role: "ADMIN"
    } as IUserDTO);

    assert(user.isSuccess);
  });

  it("should create a valid user", async () => {
    const user = await User.create({
      firstName: "User",
      lastName: "User",
      email: "user@isep.ipp.pt",
      phone: "912345678",
      nif: "123456789",
      password: "P@ssw0rd10",
      role: "USER"
    } as IUserDTO);
    assert(user.isSuccess);
  });

  it("should create a user with parameters", async () => {
    const userResult = await User.create({
      firstName: "User",
      lastName: "User",
      email: "user@isep.ipp.pt",
      phone: "912345678",
      nif: "123456789",
      password: "P@ssw0rd10",
      role: "USER"
    } as IUserDTO);

    assert(userResult.isSuccess);
    const user = userResult.getValue();
    assert(user.id);
    assert(user.firstName === "User");
    assert(user.lastName === "User");
    assert(user.email === "user@isep.ipp.pt");
    assert(user.phone === "912345678");
    assert(user.nif === "123456789");
    assert(user.password);
    assert(user.password !== "P@ssw0rd10"); // make sure password is hashed
    assert(user.role === UserRole.USER);
  });


  it("should not create a user from null", async () => {
    const user = await User.create(null);
    assert(user.isFailure);
  });

  it("should not create a user from undefined", async () => {
    const user = await User.create(undefined);
    assert(user.isFailure);
  });

  it("should not create an administrator with null firstName", async () => {
    const user = await User.create({
      firstName: null,
      lastName: "Administrator",
      email: "admin@isep.ipp.pt",
      phone: "912345678",
      password: "P@ssw0rd10",
      role: UserRole.ADMIN
    } as IUserDTO);
    assert(user.isFailure);
  });

  // Tests for firstName (admin)
  it("should not create an administrator with undefined firstName", async () => {
    const user = await User.create({
      firstName: undefined,
      lastName: "Administrator",
      email: "admin@isep.ipp.pt",
      phone: "912345678",
      password: "P@ssw0rd10",
      role: UserRole.ADMIN
    } as IUserDTO);
    assert(user.isFailure);
  });

  it("should not create an administrator with empty firstName", async () => {
    const user = await User.create({
      firstName: "",
      lastName: "Administrator",
      email: "admin@isep.ipp.pt",
      phone: "912345678",
      password: "P@ssw0rd10",
      role: UserRole.ADMIN
    } as IUserDTO);
    assert(user.isFailure);
  });

  it("should not create an administrator with blank (whitespace-only) firstName", async () => {
    const user = await User.create({
      firstName: "    ",
      lastName: "Administrator",
      email: "admin@isep.ipp.pt",
      phone: "912345678",
      password: "P@ssw0rd10",
      role: UserRole.ADMIN
    } as IUserDTO);
    assert(user.isFailure);
  });

  // Tests for lastName (admin)
  it("should not create an administrator with null lastName", async () => {
    const user = await User.create({
      firstName: "John",
      lastName: null,
      email: "admin@isep.ipp.pt",
      phone: "912345678",
      password: "P@ssw0rd10",
      role: UserRole.ADMIN
    } as IUserDTO);
    assert(user.isFailure);
  });

  it("should not create an administrator with undefined lastName", async () => {
    const user = await User.create({
      firstName: "John",
      lastName: undefined,
      email: "admin@isep.ipp.pt",
      phone: "912345678",
      password: "P@ssw0rd10",
      role: UserRole.ADMIN
    } as IUserDTO);
    assert(user.isFailure);
  });

  it("should not create an administrator with empty lastName", async () => {
    const user = await User.create({
      firstName: "John",
      lastName: "",
      email: "admin@isep.ipp.pt",
      phone: "912345678",
      password: "P@ssw0rd10",
      role: UserRole.ADMIN
    } as IUserDTO);
    assert(user.isFailure);
  });

  it("should not create an administrator with blank (whitespace-only) lastName", async () => {
    const user = await User.create({
      firstName: "John",
      lastName: "    ",
      email: "admin@isep.ipp.pt",
      phone: "912345678",
      password: "P@ssw0rd10",
      role: UserRole.ADMIN
    } as IUserDTO);
    assert(user.isFailure);
  });

  // Tests for email (admin)
  it("should not create an administrator with null email", async () => {
    const user = await User.create({
      firstName: "John",
      lastName: "Doe",
      email: null,
      phone: "912345678",
      password: "P@ssw0rd10",
      role: UserRole.ADMIN
    } as IUserDTO);
    assert(user.isFailure);
  });

  it("should not create an administrator with undefined email", async () => {
    const user = await User.create({
      firstName: "John",
      lastName: "Doe",
      email: undefined,
      phone: "912345678",
      password: "P@ssw0rd10",
      role: UserRole.ADMIN
    } as IUserDTO);
    assert(user.isFailure);
  });

  it("should not create an administrator with empty email", async () => {
    const user = await User.create({
      firstName: "John",
      lastName: "Doe",
      email: "",
      phone: "912345678",
      password: "P@ssw0rd10",
      role: UserRole.ADMIN
    } as IUserDTO);
    assert(user.isFailure);
  });

  it("should not create an administrator with blank (whitespace-only) email", async () => {
    const user = await User.create({
      firstName: "John",
      lastName: "Doe",
      email: "    ",
      phone: "912345678",
      password: "P@ssw0rd10",
      role: UserRole.ADMIN
    } as IUserDTO);
    assert(user.isFailure);
  });

  // Tests for phone (admin)
  it("should not create an administrator with null phone", async () => {
    const user = await User.create({
      firstName: "John",
      lastName: "Doe",
      email: "admin@isep.ipp.pt",
      phone: null,
      password: "P@ssw0rd10",
      role: UserRole.ADMIN
    } as IUserDTO);
    assert(user.isFailure);
  });

  it("should not create an administrator with undefined phone", async () => {
    const user = await User.create({
      firstName: "John",
      lastName: "Doe",
      email: "admin@isep.ipp.pt",
      phone: undefined,
      password: "P@ssw0rd10",
      role: UserRole.ADMIN
    } as IUserDTO);
    assert(user.isFailure);
  });

  it("should not create an administrator with empty phone", async () => {
    const user = await User.create({
      firstName: "John",
      lastName: "Doe",
      email: "admin@isep.ipp.pt",
      phone: "",
      password: "P@ssw0rd10",
      role: UserRole.ADMIN
    } as IUserDTO);
    assert(user.isFailure);
  });

  it("should not create an administrator with blank (whitespace-only) phone", async () => {
    const user = await User.create({
      firstName: "John",
      lastName: "Doe",
      email: "admin@isep.ipp.pt",
      phone: "    ",
      password: "P@ssw0rd10",
      role: UserRole.ADMIN
    } as IUserDTO);
    assert(user.isFailure);
  });

  // Tests for password (admin)
  it("should not create an administrator with null password", async () => {
    const user = await User.create({
      firstName: "John",
      lastName: "Doe",
      email: "admin@isep.ipp.pt",
      phone: "912345678",
      password: null,
      role: UserRole.ADMIN
    } as IUserDTO);
    assert(user.isFailure);
  });

  it("should not create an administrator with undefined password", async () => {
    const user = await User.create({
      firstName: "John",
      lastName: "Doe",
      email: "admin@isep.ipp.pt",
      phone: "912345678",
      password: undefined,
      role: UserRole.ADMIN
    } as IUserDTO);
    assert(user.isFailure);
  });

  it("should not create an administrator with empty password", async () => {
    const user = await User.create({
      firstName: "John",
      lastName: "Doe",
      email: "admin@isep.ipp.pt",
      phone: "912345678",
      password: "",
      role: UserRole.ADMIN
    } as IUserDTO);
    assert(user.isFailure);
  });

  it("should not create an administrator with blank (whitespace-only) password", async () => {
    const user = await User.create({
      firstName: "John",
      lastName: "Doe",
      email: "admin@isep.ipp.pt",
      phone: "912345678",
      password: "    ",
      role: UserRole.ADMIN
    } as IUserDTO);
    assert(user.isFailure);
  });

  it("should not create a user without nif", async () => {
    const user = await User.create({
      firstName: "User",
      lastName: "User",
      email: "user@isep.ipp.pt",
      phone: "912345678",
      password: "P@ssw0rd10",
      role: UserRole.USER
    } as IUserDTO);

    assert(user.isFailure);
  });

  // Tests for firstName (user)
  it("should not create a user with null firstName", async () => {
    const user = await User.create({
      firstName: null,
      lastName: "User",
      email: "user@isep.ipp.pt",
      phone: "912345678",
      nif: "123456789",
      password: "P@ssw0rd10",
      role: UserRole.USER
    } as IUserDTO);

    assert(user.isFailure);
  });

  it("should not create a user with undefined firstName", async () => {
    const user = await User.create({
      firstName: undefined,
      lastName: "User",
      email: "user@isep.ipp.pt",
      phone: "912345678",
      nif: "123456789",
      password: "P@ssw0rd10",
      role: UserRole.USER
    } as IUserDTO);

    assert(user.isFailure);
  });

  it("should not create a user with empty firstName", async () => {
    const user = await User.create({
      firstName: "",
      lastName: "User",
      email: "user@isep.ipp.pt",
      phone: "912345678",
      nif: "123456789",
      password: "P@ssw0rd10",
      role: UserRole.USER
    } as IUserDTO);

    assert(user.isFailure);
  });

  it("should not create a user with blank (whitespace-only) firstName", async () => {
    const user = await User.create({
      firstName: "    ",
      lastName: "User",
      email: "user@isep.ipp.pt",
      phone: "912345678",
      nif: "123456789",
      password: "P@ssw0rd10",
      role: UserRole.USER
    } as IUserDTO);

    assert(user.isFailure);
  });

  // Tests for lastName (user)
  it("should not create a user with null lastName", async () => {
    const user = await User.create({
      firstName: "John",
      lastName: null,
      email: "user@isep.ipp.pt",
      phone: "912345678",
      nif: "123456789",
      password: "P@ssw0rd10",
      role: UserRole.USER
    } as IUserDTO);

    assert(user.isFailure);
  });

  it("should not create a user with undefined lastName", async () => {
    const user = await User.create({
      firstName: "John",
      lastName: undefined,
      email: "user@isep.ipp.pt",
      phone: "912345678",
      nif: "123456789",
      password: "P@ssw0rd10",
      role: UserRole.USER
    } as IUserDTO);

    assert(user.isFailure);
  });

  it("should not create a user with empty lastName", async () => {
    const user = await User.create({
      firstName: "John",
      lastName: "",
      email: "user@isep.ipp.pt",
      phone: "912345678",
      nif: "123456789",
      password: "P@ssw0rd10",
      role: UserRole.USER
    } as IUserDTO);

    assert(user.isFailure);
  });

  it("should not create a user with blank (whitespace-only) lastName", async () => {
    const user = await User.create({
      firstName: "John",
      lastName: "    ",
      email: "user@isep.ipp.pt",
      phone: "912345678",
      nif: "123456789",
      password: "P@ssw0rd10",
      role: UserRole.USER
    } as IUserDTO);

    assert(user.isFailure);
  });

  // Tests for email (user)
  it("should not create a user with null email", async () => {
    const user = await User.create({
      firstName: "John",
      lastName: "Doe",
      email: null,
      phone: "912345678",
      nif: "123456789",
      password: "P@ssw0rd10",
      role: UserRole.USER
    } as IUserDTO);

    assert(user.isFailure);
  });

  it("should not create a user with undefined email", async () => {
    const user = await User.create({
      firstName: "John",
      lastName: "Doe",
      email: undefined,
      phone: "912345678",
      nif: "123456789",
      password: "P@ssw0rd10",
      role: UserRole.USER
    } as IUserDTO);

    assert(user.isFailure);
  });

  it("should not create a user with empty email", async () => {
    const user = await User.create({
      firstName: "John",
      lastName: "Doe",
      email: "",
      phone: "912345678",
      nif: "123456789",
      password: "P@ssw0rd10",
      role: UserRole.USER
    } as IUserDTO);

    assert(user.isFailure);
  });

  it("should not create a user with blank (whitespace-only) email", async () => {
    const user = await User.create({
      firstName: "John",
      lastName: "Doe",
      email: "    ",
      phone: "912345678",
      nif: "123456789",
      password: "P@ssw0rd10",
      role: UserRole.USER
    } as IUserDTO);

    assert(user.isFailure);
  });

  // Tests for phone (user)
  it("should not create a user with null phone", async () => {
    const user = await User.create({
      firstName: "John",
      lastName: "Doe",
      email: "user@isep.ipp.pt",
      phone: null,
      nif: "123456789",
      password: "P@ssw0rd10",
      role: UserRole.USER
    } as IUserDTO);

    assert(user.isFailure);
  });

  it("should not create a user with undefined phone", async () => {
    const user = await User.create({
      firstName: "John",
      lastName: "Doe",
      email: "user@isep.ipp.pt",
      phone: undefined,
      nif: "123456789",
      password: "P@ssw0rd10",
      role: UserRole.USER
    } as IUserDTO);

    assert(user.isFailure);
  });

  it("should not create a user with empty phone", async () => {
    const user = await User.create({
      firstName: "John",
      lastName: "Doe",
      email: "user@isep.ipp.pt",
      phone: "",
      nif: "123456789",
      password: "P@ssw0rd10",
      role: UserRole.USER
    } as IUserDTO);

    assert(user.isFailure);
  });

  it("should not create a user with blank (whitespace-only) phone", async () => {
    const user = await User.create({
      firstName: "John",
      lastName: "Doe",
      email: "user@isep.ipp.pt",
      phone: "    ",
      nif: "123456789",
      password: "P@ssw0rd10",
      role: UserRole.USER
    } as IUserDTO);

    assert(user.isFailure);
  });

  // Tests for nif (user)
  it("should not create a user with null nif", async () => {
    const user = await User.create({
      firstName: "John",
      lastName: "Doe",
      email: "user@isep.ipp.pt",
      phone: "912345678",
      nif: null,
      password: "P@ssw0rd10",
      role: UserRole.USER
    } as IUserDTO);

    assert(user.isFailure);
  });

  it("should not create a user with undefined nif", async () => {
    const user = await User.create({
      firstName: "John",
      lastName: "Doe",
      email: "user@isep.ipp.pt",
      phone: "912345678",
      nif: undefined,
      password: "P@ssw0rd10",
      role: UserRole.USER
    } as IUserDTO);

    assert(user.isFailure);
  });

  it("should not create a user with empty nif", async () => {
    const user = await User.create({
      firstName: "John",
      lastName: "Doe",
      email: "user@isep.ipp.pt",
      phone: "912345678",
      nif: "",
      password: "P@ssw0rd10",
      role: UserRole.USER
    } as IUserDTO);

    assert(user.isFailure);
  });

  it("should not create a user with blank (whitespace-only) nif", async () => {
    const user = await User.create({
      firstName: "John",
      lastName: "Doe",
      email: "user@isep.ipp.pt",
      phone: "912345678",
      nif: "    ",
      password: "P@ssw0rd10",
      role: UserRole.USER
    } as IUserDTO);

    assert(user.isFailure);
  });

  // Tests for password (user)
  it("should not create a user with null password", async () => {
    const user = await User.create({
      firstName: "John",
      lastName: "Doe",
      email: "user@isep.ipp.pt",
      phone: "912345678",
      nif: "123456789",
      password: null,
      role: UserRole.USER
    } as IUserDTO);

    assert(user.isFailure);
  });

  it("should not create a user with undefined password", async () => {
    const user = await User.create({
      firstName: "John",
      lastName: "Doe",
      email: "user@isep.ipp.pt",
      phone: "912345678",
      nif: "123456789",
      password: undefined,
      role: UserRole.USER
    } as IUserDTO);

    assert(user.isFailure);
  });

  it("should not create a user with empty password", async () => {
    const user = await User.create({
      firstName: "John",
      lastName: "Doe",
      email: "user@isep.ipp.pt",
      phone: "912345678",
      nif: "123456789",
      password: "",
      role: UserRole.USER
    } as IUserDTO);

    assert(user.isFailure);
  });

  it("should not create a user with blank (whitespace-only) password", async () => {
    const user = await User.create({
      firstName: "John",
      lastName: "Doe",
      email: "user@isep.ipp.pt",
      phone: "912345678",
      nif: "123456789",
      password: "    ",
      role: UserRole.USER
    } as IUserDTO);

    assert(user.isFailure);
  });
});
