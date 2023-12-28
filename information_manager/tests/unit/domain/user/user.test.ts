import {User} from "../../../../src/domain/user/user";
import {UserRole} from "../../../../src/domain/user/userRole";
import {IUserDTO} from "../../../../src/dto/IUserDTO";
// @ts-ignore
import assert from "assert";

describe("User", () => {
  it("should create a valid administrator", async () => {
    const user = await User.create({
      firstName: "Administrator",
      lastName: "Administrator",
      email: "admin@isep.ipp.pt",
      phone: "912345678",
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
      role: "ADMIN"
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
      role: "ADMIN"
    } as IUserDTO);
    assert(user.isFailure);
  });

  it("should not create an administrator with empty firstName", async () => {
    const user = await User.create({
      firstName: "",
      lastName: "Administrator",
      email: "admin@isep.ipp.pt",
      phone: "912345678",
      role: "ADMIN"
    } as IUserDTO);
    assert(user.isFailure);
  });

  it("should not create an administrator with blank (whitespace-only) firstName", async () => {
    const user = await User.create({
      firstName: "    ",
      lastName: "Administrator",
      email: "admin@isep.ipp.pt",
      phone: "912345678",
      role: "ADMIN"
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
      role: "ADMIN"
    } as IUserDTO);
    assert(user.isFailure);
  });

  it("should not create an administrator with undefined lastName", async () => {
    const user = await User.create({
      firstName: "John",
      lastName: undefined,
      email: "admin@isep.ipp.pt",
      phone: "912345678",
      role: "ADMIN"
    } as IUserDTO);
    assert(user.isFailure);
  });

  it("should not create an administrator with empty lastName", async () => {
    const user = await User.create({
      firstName: "John",
      lastName: "",
      email: "admin@isep.ipp.pt",
      phone: "912345678",
      role: "ADMIN"
    } as IUserDTO);
    assert(user.isFailure);
  });

  it("should not create an administrator with blank (whitespace-only) lastName", async () => {
    const user = await User.create({
      firstName: "John",
      lastName: "    ",
      email: "admin@isep.ipp.pt",
      phone: "912345678",
      role: "ADMIN"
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
      role: "ADMIN"
    } as IUserDTO);
    assert(user.isFailure);
  });

  it("should not create an administrator with undefined email", async () => {
    const user = await User.create({
      firstName: "John",
      lastName: "Doe",
      email: undefined,
      phone: "912345678",
      role: "ADMIN"
    } as IUserDTO);
    assert(user.isFailure);
  });

  it("should not create an administrator with empty email", async () => {
    const user = await User.create({
      firstName: "John",
      lastName: "Doe",
      email: "",
      phone: "912345678",
      role: "ADMIN"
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
      role: "ADMIN"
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
      role: "ADMIN"
    } as IUserDTO);
    assert(user.isFailure);
  });

  it("should not create an administrator with undefined phone", async () => {
    const user = await User.create({
      firstName: "John",
      lastName: "Doe",
      email: "admin@isep.ipp.pt",
      phone: undefined,
      role: "ADMIN"
    } as IUserDTO);
    assert(user.isFailure);
  });

  it("should not create an administrator with empty phone", async () => {
    const user = await User.create({
      firstName: "John",
      lastName: "Doe",
      email: "admin@isep.ipp.pt",
      phone: "",
      role: "ADMIN"
    } as IUserDTO);
    assert(user.isFailure);
  });

  it("should not create an administrator with blank (whitespace-only) phone", async () => {
    const user = await User.create({
      firstName: "John",
      lastName: "Doe",
      email: "admin@isep.ipp.pt",
      phone: "    ",
      role: "ADMIN"
    } as IUserDTO);
    assert(user.isFailure);
  });

  it("should not create a user without nif", async () => {
    const user = await User.create({
      firstName: "User",
      lastName: "User",
      email: "user@isep.ipp.pt",
      phone: "912345678",
      role: "USER"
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
      role: "USER"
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
      role: "USER"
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
      role: "USER"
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
      role: "USER"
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
      role: "USER"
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
      role: "USER"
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
      role: "USER"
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
      role: "USER"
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
      role: "USER"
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
      role: "USER"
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
      role: "USER"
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
      role: "USER"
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
      role: "USER"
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
      role: "USER"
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
      role: "USER"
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
      role: "USER"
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
      role: "USER"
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
      role: "USER"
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
      role: "USER"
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
      role: "USER"
    } as IUserDTO);

    assert(user.isFailure);
  });

  it("should edit an admin firstName", async () => {
    let admin = (await User.create({
      firstName: "John",
      lastName: "Doe",
      email: "user@isep.ipp.pt",
      phone: "912345678",
      role: "ADMIN"
    } as IUserDTO)).getValue();

    admin.editData({
      firstName: "altered"
    } as IUserDTO);

    assert(admin.firstName === "altered");
    assert(admin.lastName === "Doe");
    assert(admin.email === "user@isep.ipp.pt");
    assert(admin.phone === "912345678");
    assert(admin.role === UserRole.ADMIN);
  });

  it("should edit an admin lastName", async () => {
    const admin = (await User.create({
      firstName: "John",
      lastName: "Doe",
      email: "user@isep.ipp.pt",
      phone: "912345678",
      role: "ADMIN"
    } as IUserDTO)).getValue();

    admin.editData({
      lastName: "altered"
    } as IUserDTO);

    assert(admin.firstName === "John");
    assert(admin.lastName === "altered");
    assert(admin.email === "user@isep.ipp.pt");
    assert(admin.phone === "912345678");
    assert(admin.role === UserRole.ADMIN);
  });

  it("should not edit an admin email", async () => {
    const admin = (await User.create({
      firstName: "John",
      lastName: "Doe",
      email: "user@isep.ipp.pt",
      phone: "912345678",
      role: "ADMIN"
    } as IUserDTO)).getValue();

    admin.editData({
      email: "altered@isep.ipp.pt"
    } as IUserDTO);

    assert(admin.firstName === "John");
    assert(admin.lastName === "Doe");
    assert(admin.email === "user@isep.ipp.pt");
    assert(admin.phone === "912345678");
    assert(admin.role === UserRole.ADMIN);
  });

  it("should edit an admin phone", async () => {
    const admin = (await User.create({
      firstName: "John",
      lastName: "Doe",
      email: "user@isep.ipp.pt",
      phone: "912345678",
      role: "ADMIN"
    } as IUserDTO)).getValue();

    admin.editData({
      phone: "911222333"
    } as IUserDTO);

    assert(admin.firstName === "John");
    assert(admin.lastName === "Doe");
    assert(admin.email === "user@isep.ipp.pt");
    assert(admin.phone === "911222333");
    assert(admin.role === UserRole.ADMIN);
  });

  it("should not edit an admin nif", async () => {
    const admin = (await User.create({
      firstName: "John",
      lastName: "Doe",
      email: "user@isep.ipp.pt",
      phone: "912345678",
      role: "ADMIN"
    } as IUserDTO)).getValue();

    admin.editData({
      nif: "123456789"
    } as IUserDTO);

    assert(admin.firstName === "John");
    assert(admin.lastName === "Doe");
    assert(admin.email === "user@isep.ipp.pt");
    assert(admin.phone === "912345678");
    assert(admin.role === UserRole.ADMIN);
    assert(admin.nif !== "123456789");
  });

  it("should edit an user firstName", async () => {
    const user = (await User.create({
      firstName: "John",
      lastName: "Doe",
      email: "user@isep.ipp.pt",
      nif: "123456789",
      phone: "912345678",
      role: "USER"
    } as IUserDTO)).getValue();

    user.editData({
      firstName: "altered"
    } as IUserDTO);

    assert(user.firstName === "altered");
    assert(user.lastName === "Doe");
    assert(user.email === "user@isep.ipp.pt");
    assert(user.phone === "912345678");
    assert(user.nif === "123456789");
    assert(user.role === UserRole.USER);
  });

  it("should edit an user lastName", async () => {
    const user = (await User.create({
      firstName: "John",
      lastName: "Doe",
      email: "user@isep.ipp.pt",
      nif: "123456789",
      phone: "912345678",
      role: "USER"
    } as IUserDTO)).getValue();

    user.editData({
      lastName: "altered"
    } as IUserDTO);

    assert(user.firstName === "John");
    assert(user.lastName === "altered");
    assert(user.email === "user@isep.ipp.pt");
    assert(user.phone === "912345678");
    assert(user.nif === "123456789");
    assert(user.role === UserRole.USER);
  });

  it("should edit an user phone", async () => {
    const user = (await User.create({
      firstName: "John",
      lastName: "Doe",
      email: "user@isep.ipp.pt",
      nif: "123456789",
      phone: "912345678",
      role: "USER"
    } as IUserDTO)).getValue();

    user.editData({
      phone: "911222333"
    } as IUserDTO);

    assert(user.firstName === "John");
    assert(user.lastName === "Doe");
    assert(user.email === "user@isep.ipp.pt");
    assert(user.phone === "911222333");
    assert(user.nif === "123456789");
    assert(user.role === UserRole.USER);
  });

  it("should edit an user nif", async () => {
    const user = (await User.create({
      firstName: "John",
      lastName: "Doe",
      email: "user@isep.ipp.pt",
      nif: "123456789",
      phone: "912345678",
      role: "USER"
    } as IUserDTO)).getValue();

    user.editData({
      nif: "111222333"
    } as IUserDTO);

    assert(user.firstName === "John");
    assert(user.lastName === "Doe");
    assert(user.email === "user@isep.ipp.pt");
    assert(user.phone === "912345678");
    assert(user.nif === "111222333");
    assert(user.role === UserRole.USER);
  });

  it("should not edit an user email", async () => {
    const user = (await User.create({
      firstName: "John",
      lastName: "Doe",
      email: "user@isep.ipp.pt",
      nif: "123456789",
      phone: "912345678",
      role: "USER"
    } as IUserDTO)).getValue();

    user.editData({
      email: "altered@isep.ipp.pt"
    } as IUserDTO);

    assert(user.firstName === "John");
    assert(user.lastName === "Doe");
    assert(user.email === "user@isep.ipp.pt");
    assert(user.phone === "912345678");
    assert(user.nif === "123456789");
    assert(user.role === UserRole.USER);
  });

  it("should not edit an user role", async () => {
    const user = (await User.create({
      firstName: "John",
      lastName: "Doe",
      email: "user@isep.ipp.pt",
      nif: "123456789",
      phone: "912345678",
      role: "USER"
    } as IUserDTO)).getValue();

    user.editData({
      role: "ADMIN"
    } as IUserDTO);

    assert(user.firstName === "John");
    assert(user.lastName === "Doe");
    assert(user.email === "user@isep.ipp.pt");
    assert(user.phone === "912345678");
    assert(user.nif === "123456789");
    assert(user.role === UserRole.USER);
  });

  it('should not edit firstName to null', async () => {
    const user = (await User.create({
      firstName: "John",
      lastName: "Doe",
      email: "user@isep.ipp.pt",
      phone: "912345678",
      nif: "123456789",
      role: "USER"
    } as IUserDTO)).getValue();

    user.editData({
      firstName: null
    } as IUserDTO);

    assert(user.firstName === "John");
    assert(user.lastName === "Doe");
    assert(user.email === "user@isep.ipp.pt");
    assert(user.phone === "912345678");
    assert(user.nif === "123456789");
    assert(user.role === UserRole.USER);
  });

  it('should not edit firstName to undefined', async () => {
    const user = (await User.create({
      firstName: "John",
      lastName: "Doe",
      email: "user@isep.ipp.pt",
      phone: "912345678",
      nif: "123456789",
      role: "USER"
    } as IUserDTO)).getValue();

    user.editData({
      firstName: undefined
    } as IUserDTO);

    assert(user.firstName === "John");
    assert(user.lastName === "Doe");
    assert(user.email === "user@isep.ipp.pt");
    assert(user.phone === "912345678");
    assert(user.nif === "123456789");
    assert(user.role === UserRole.USER);
  });

  it('should not edit firstName to empty', async () => {
    const user = (await User.create({
      firstName: "John",
      lastName: "Doe",
      email: "user@isep.ipp.pt",
      phone: "912345678",
      nif: "123456789",
      role: "USER"
    } as IUserDTO)).getValue();

    user.editData({
      firstName: ""
    } as IUserDTO);

    assert(user.firstName === "John");
    assert(user.lastName === "Doe");
    assert(user.email === "user@isep.ipp.pt");
    assert(user.phone === "912345678");
    assert(user.nif === "123456789");
    assert(user.role === UserRole.USER);
  });

  it('should not edit firstName to blank', async () => {
    const user = (await User.create({
      firstName: "John",
      lastName: "Doe",
      email: "user@isep.ipp.pt",
      phone: "912345678",
      nif: "123456789",
      role: "USER"
    } as IUserDTO)).getValue();

    user.editData({
      firstName: "    "
    } as IUserDTO);

    assert(user.firstName === "John");
    assert(user.lastName === "Doe");
    assert(user.email === "user@isep.ipp.pt");
    assert(user.phone === "912345678");
    assert(user.nif === "123456789");
    assert(user.role === UserRole.USER);
  });

  it('should not edit lastName to null', async () => {
    const user = (await User.create({
      firstName: "John",
      lastName: "Doe",
      email: "user@isep.ipp.pt",
      phone: "912345678",
      nif: "123456789",
      role: "USER"
    } as IUserDTO)).getValue();

    user.editData({
      lastName: null
    } as IUserDTO);

    assert(user.firstName === "John");
    assert(user.lastName === "Doe");
    assert(user.email === "user@isep.ipp.pt");
    assert(user.phone === "912345678");
    assert(user.nif === "123456789");
    assert(user.role === UserRole.USER);
  });

  it('should not edit lastName to undefined', async () => {
    const user = (await User.create({
      firstName: "John",
      lastName: "Doe",
      email: "user@isep.ipp.pt",
      phone: "912345678",
      nif: "123456789",
      role: "USER"
    } as IUserDTO)).getValue();

    user.editData({
      lastName: undefined
    } as IUserDTO);

    assert(user.firstName === "John");
    assert(user.lastName === "Doe");
    assert(user.email === "user@isep.ipp.pt");
    assert(user.phone === "912345678");
    assert(user.nif === "123456789");
    assert(user.role === UserRole.USER);
  });

  it('should not edit lastName to empty', async () => {
    const user = (await User.create({
      firstName: "John",
      lastName: "Doe",
      email: "user@isep.ipp.pt",
      phone: "912345678",
      nif: "123456789",
      role: "USER"
    } as IUserDTO)).getValue();

    user.editData({
      lastName: ""
    } as IUserDTO);

    assert(user.firstName === "John");
    assert(user.lastName === "Doe");
    assert(user.email === "user@isep.ipp.pt");
    assert(user.phone === "912345678");
    assert(user.nif === "123456789");
    assert(user.role === UserRole.USER);
  });

  it('should not edit lastName to blank', async () => {
    const user = (await User.create({
      firstName: "John",
      lastName: "Doe",
      email: "user@isep.ipp.pt",
      phone: "912345678",
      nif: "123456789",
      role: "USER"
    } as IUserDTO)).getValue();

    user.editData({
      lastName: "    "
    } as IUserDTO);

    assert(user.firstName === "John");
    assert(user.lastName === "Doe");
    assert(user.email === "user@isep.ipp.pt");
    assert(user.phone === "912345678");
    assert(user.nif === "123456789");
    assert(user.role === UserRole.USER);
  });

  it('should not edit email to null', async () => {
    const user = (await User.create({
      firstName: "John",
      lastName: "Doe",
      email: "user@isep.ipp.pt",
      phone: "912345678",
      nif: "123456789",
      role: "USER"
    } as IUserDTO)).getValue();

    user.editData({
      email: null
    } as IUserDTO);

    assert(user.firstName === "John");
    assert(user.lastName === "Doe");
    assert(user.email === "user@isep.ipp.pt");
    assert(user.phone === "912345678");
    assert(user.nif === "123456789");
    assert(user.role === UserRole.USER);
  });

  it('should not edit email to undefined', async () => {
    const user = (await User.create({
      firstName: "John",
      lastName: "Doe",
      email: "user@isep.ipp.pt",
      nif: "123456789",
      phone: "912345678",
      role: "USER"
    } as IUserDTO)).getValue();

    user.editData({
      email: undefined
    } as IUserDTO);

    assert(user.firstName === "John");
    assert(user.lastName === "Doe");
    assert(user.email === "user@isep.ipp.pt");
    assert(user.nif === "123456789");
    assert(user.phone === "912345678");
    assert(user.role === UserRole.USER);
  });

  it('should not edit email to empty', async () => {
    const user = (await User.create({
      firstName: "John",
      lastName: "Doe",
      email: "user@isep.ipp.pt",
      nif: "123456789",
      phone: "912345678",
      role: "USER"
    } as IUserDTO)).getValue();

    user.editData({
      email: ""
    } as IUserDTO);

    assert(user.firstName === "John");
    assert(user.lastName === "Doe");
    assert(user.email === "user@isep.ipp.pt");
    assert(user.nif === "123456789");
    assert(user.phone === "912345678");
    assert(user.role === UserRole.USER);
  });

  it('should not edit email to blank', async () => {
    const user = (await User.create({
      firstName: "John",
      lastName: "Doe",
      email: "user@isep.ipp.pt",
      nif: "123456789",
      phone: "912345678",
      role: "USER"
    } as IUserDTO)).getValue();

    user.editData({
      email: "    "
    } as IUserDTO);

    assert(user.firstName === "John");
    assert(user.lastName === "Doe");
    assert(user.email === "user@isep.ipp.pt");
    assert(user.nif === "123456789");
    assert(user.phone === "912345678");
    assert(user.role === UserRole.USER);
  });

  it('should not edit phone to null', async () => {
    const user = (await User.create({
      firstName: "John",
      lastName: "Doe",
      email: "user@isep.ipp.pt",
      nif: "123456789",
      phone: "912345678",
      role: "USER"
    } as IUserDTO)).getValue();

    user.editData({
      phone: null
    } as IUserDTO);

    assert(user.firstName === "John");
    assert(user.lastName === "Doe");
    assert(user.email === "user@isep.ipp.pt");
    assert(user.nif === "123456789");
    assert(user.phone === "912345678");
    assert(user.role === UserRole.USER);
  });

  it('should not edit phone to undefined', async () => {
    const user = (await User.create({
      firstName: "John",
      lastName: "Doe",
      email: "user@isep.ipp.pt",
      nif: "123456789",
      phone: "912345678",
      role: "USER"
    } as IUserDTO)).getValue();

    user.editData({
      phone: undefined
    } as IUserDTO);

    assert(user.firstName === "John");
    assert(user.lastName === "Doe");
    assert(user.email === "user@isep.ipp.pt");
    assert(user.nif === "123456789");
    assert(user.phone === "912345678");
    assert(user.role === UserRole.USER);
  });

  it('should not edit phone to empty', async () => {
    const user = (await User.create({
      firstName: "John",
      lastName: "Doe",
      email: "user@isep.ipp.pt",
      nif: "123456789",
      phone: "912345678",
      role: "USER"
    } as IUserDTO)).getValue();

    user.editData({
      phone: ""
    } as IUserDTO);

    assert(user.firstName === "John");
    assert(user.lastName === "Doe");
    assert(user.email === "user@isep.ipp.pt");
    assert(user.nif === "123456789");
    assert(user.phone === "912345678");
    assert(user.role === UserRole.USER);
  });

  it('should not edit phone to blank', async () => {
    const user = (await User.create({
      firstName: "John",
      lastName: "Doe",
      email: "user@isep.ipp.pt",
      nif: "123456789",
      phone: "912345678",
      role: "USER"
    } as IUserDTO)).getValue();

    user.editData({
      phone: "    "
    } as IUserDTO);

    assert(user.firstName === "John");
    assert(user.lastName === "Doe");
    assert(user.email === "user@isep.ipp.pt");
    assert(user.nif === "123456789");
    assert(user.phone === "912345678");
    assert(user.role === UserRole.USER);
  });

  it('should not edit nif to null', async () => {
    const user = (await User.create({
      firstName: "John",
      lastName: "Doe",
      email: "user@isep.ipp.pt",
      nif: "123456789",
      phone: "912345678",
      role: "USER"
    } as IUserDTO)).getValue();

    user.editData({
      nif: null
    } as IUserDTO);

    assert(user.firstName === "John");
    assert(user.lastName === "Doe");
    assert(user.email === "user@isep.ipp.pt");
    assert(user.nif === "123456789");
    assert(user.phone === "912345678");
    assert(user.role === UserRole.USER);
  });

  it('should not edit nif to undefined', async () => {
    const user = (await User.create({
      firstName: "John",
      lastName: "Doe",
      email: "user@isep.ipp.pt",
      nif: "123456789",
      phone: "912345678",
      role: "USER"
    } as IUserDTO)).getValue();

    user.editData({
      nif: undefined
    } as IUserDTO);

    assert(user.firstName === "John");
    assert(user.lastName === "Doe");
    assert(user.email === "user@isep.ipp.pt");
    assert(user.nif === "123456789");
    assert(user.phone === "912345678");
    assert(user.role === UserRole.USER);
  });

  it('should not edit nif to empty', async () => {
    const user = (await User.create({
      firstName: "John",
      lastName: "Doe",
      email: "user@isep.ipp.pt",
      nif: "123456789",
      phone: "912345678",
      role: "USER"
    } as IUserDTO)).getValue();

    user.editData({
      nif: ""
    } as IUserDTO);

    assert(user.firstName === "John");
    assert(user.lastName === "Doe");
    assert(user.email === "user@isep.ipp.pt");
    assert(user.nif === "123456789");
    assert(user.phone === "912345678");
    assert(user.role === UserRole.USER);
  });

  it('should not edit nif to blank', async () => {
    const user = (await User.create({
      firstName: "John",
      lastName: "Doe",
      email: "user@isep.ipp.pt",
      nif: "123456789",
      phone: "912345678",
      role: "USER"
    } as IUserDTO)).getValue();

    user.editData({
      nif: "    "
    } as IUserDTO);

    assert(user.firstName === "John");
    assert(user.lastName === "Doe");
    assert(user.email === "user@isep.ipp.pt");
    assert(user.nif === "123456789");
    assert(user.phone === "912345678");
    assert(user.role === UserRole.USER);
  });

  it('should not edit role to null', async () => {
    const user = (await User.create({
      firstName: "John",
      lastName: "Doe",
      email: "user@isep.ipp.pt",
      nif: "123456789",
      phone: "912345678",
      role: "USER"
    } as IUserDTO)).getValue();

    user.editData({
      role: null
    } as IUserDTO);

    assert(user.firstName === "John");
    assert(user.lastName === "Doe");
    assert(user.email === "user@isep.ipp.pt");
    assert(user.nif === "123456789");
    assert(user.phone === "912345678");
    assert(user.role === UserRole.USER);
  });

  it('should not edit role to undefined', async () => {
    const user = (await User.create({
      firstName: "John",
      lastName: "Doe",
      email: "user@isep.ipp.pt",
      nif: "123456789",
      phone: "912345678",
      role: "USER"
    } as IUserDTO)).getValue();

    user.editData({
      role: undefined
    } as IUserDTO);

    assert(user.firstName === "John");
    assert(user.lastName === "Doe");
    assert(user.email === "user@isep.ipp.pt");
    assert(user.nif === "123456789");
    assert(user.phone === "912345678");
    assert(user.role === UserRole.USER);
  });

  it('should not edit role to empty', async () => {
    const user = (await User.create({
      firstName: "John",
      lastName: "Doe",
      email: "user@isep.ipp.pt",
      nif: "123456789",
      phone: "912345678",
      role: "USER"
    } as IUserDTO)).getValue();

    user.editData({
      role: ""
    } as IUserDTO);

    assert(user.firstName === "John");
    assert(user.lastName === "Doe");
    assert(user.email === "user@isep.ipp.pt");
    assert(user.nif === "123456789");
    assert(user.phone === "912345678");
    assert(user.role === UserRole.USER);
  });

  it('should not edit role to blank', async () => {
    const user = (await User.create({
      firstName: "John",
      lastName: "Doe",
      email: "user@isep.ipp.pt",
      nif: "123456789",
      phone: "912345678",
      role: "USER"
    } as IUserDTO)).getValue();

    user.editData({
      role: "    "
    } as IUserDTO);

    assert(user.firstName === "John");
    assert(user.lastName === "Doe");
    assert(user.email === "user@isep.ipp.pt");
    assert(user.nif === "123456789");
    assert(user.phone === "912345678");
    assert(user.role === UserRole.USER);
  });

  it('should not edit to null', async () => {
    const user = (await User.create({
      firstName: "John",
      lastName: "Doe",
      email: "user@isep.ipp.pt",
      nif: "123456789",
      phone: "912345678",
      role: "USER"
    } as IUserDTO)).getValue();

    user.editData(null);

    assert(user.firstName === "John");
    assert(user.lastName === "Doe");
    assert(user.email === "user@isep.ipp.pt");
    assert(user.nif === "123456789");
    assert(user.phone === "912345678");
    assert(user.role === UserRole.USER);
  });

  it('should not edit to undefined', async () => {
    const user = (await User.create({
      firstName: "John",
      lastName: "Doe",
      email: "user@isep.ipp.pt",
      nif: "123456789",
      phone: "912345678",
      role: "USER"
    } as IUserDTO)).getValue();

    user.editData(undefined);

    assert(user.firstName === "John");
    assert(user.lastName === "Doe");
    assert(user.email === "user@isep.ipp.pt");
    assert(user.nif === "123456789");
    assert(user.phone === "912345678");
    assert(user.role === UserRole.USER);
  });
});
