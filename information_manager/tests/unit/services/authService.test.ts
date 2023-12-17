import { expect } from "chai";
import { anything, instance, mock, when } from "ts-mockito";
import IAuthService from "../../../src/services/IServices/IAuthService";
import IUserRepo from "../../../src/services/IRepos/IUserRepo";
import { UserRole } from "../../../src/domain/user/userRole";
import { IUserDTO } from "../../../src/dto/IUserDTO";
import { User } from "../../../src/domain/user/user";
import AuthService from "../../../src/services/authService";
// @ts-ignore
import assert from "assert";
import ISignupRequestRepo from "../../../src/services/IRepos/ISignupRequestRepo";

describe("AuthService", function () {
  let authService: IAuthService;
  let userRepo: IUserRepo;
  let signupRequestRepo: ISignupRequestRepo;

  beforeEach(() => {
    userRepo = mock<IUserRepo>();
    signupRequestRepo = mock<ISignupRequestRepo>();
    authService = new AuthService(instance(userRepo), instance(signupRequestRepo));
  });

  it("should register a new user", async () => {
    // Arrange
    const userDTO: IUserDTO = {
      firstName: "John",
      lastName: "Doe",
      email: "john.doe@isep.ipp.pt",
      phone: "912345678",
      nif: "123456789",
      password: "P@ssword123",
      role: "USER",
    };

    when(userRepo.findByEmail(anything())).thenResolve(null);
    when(userRepo.save(anything())).thenResolve((await User.create(userDTO)).getValue());

    // Act
    const result = await authService.register(userDTO);

    // Assert
    expect(result.isSuccess).to.be.true;
    expect(result.getValue().email).to.equal(userDTO.email);
  });

  it("should fail to register an existing user", async () => {
    // Arrange
    const userDTO: IUserDTO = {
      firstName: "John",
      lastName: "Doe",
      email: "john.doe@isep.ipp.pt",
      phone: "912345678",
      nif: "123456789",
      password: "P@ssword123",
      role: "USER",
    };

    when(userRepo.findByEmail(anything())).thenResolve((await User.create(userDTO)).getValue());

    // Act
    const result = await authService.register(userDTO);

    // Assert
    expect(result.isFailure).to.be.true;
    expect(result.errorValue()).to.equal("User already exists");
  });

  it("should get roles excluding USER role", () => {
    // Act
    const roles = authService.getRoles();

    // Assert
    expect(roles).to.have.length(Object.keys(UserRole).length - 1); // Excluding USER role
    expect(roles).to.not.include(UserRole.USER.toString());
  });

  it("should handle user creation failure", async () => {
    // Arrange
    const userDTO: IUserDTO = {
      firstName: "John",
      lastName: "Doe",
      email: "john.doe@example.com",
      phone: "123456789",
      nif: "123456789",
      password: "password123",
      role: "ADMIN",
    };

    // Simulate a failure during user creation
    when(userRepo.findByEmail(anything())).thenResolve(null);
    when(userRepo.save(anything())).thenResolve(null);

    // Act
    const result = await authService.register(userDTO);

    // Assert
    assert(result.isFailure);
  });

  it("should handle any error thrown", async () => {
    // Arrange
    const userDTO: IUserDTO = {
      firstName: "John",
      lastName: "Doe",
      email: "john.doe@example.com",
      phone: "123456789",
      nif: "123456789",
      password: "password123",
      role: "ADMIN",
    };

    // Simulate a failure during user creation
    when(userRepo.findByEmail(anything())).thenThrow(new Error("Unexpected error"));
    when(userRepo.save(anything())).thenResolve(null);

    // Act
    const result = await authService.register(userDTO);

    // Assert
    assert(result.isFailure);
  });
});

