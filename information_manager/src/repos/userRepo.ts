import {Inject, Service} from "typedi";

import {Document, Model} from "mongoose";
import {IUserPersistence} from "../dataschema/IUserPersistence";

import IUserRepo from "../services/IRepos/IUserRepo";
import {User} from "../domain/user/user";
import {UserEmail} from "../domain/user/userEmail";
import {UserMap} from "../mappers/UserMap";

@Service()
export default class UserRepo implements IUserRepo {

  constructor(
    @Inject("userSchema") private userSchema: Model<IUserPersistence & Document>,
    @Inject("logger") private logger
  ) {
  }

  public async exists(userId: string): Promise<boolean> {
    const query = {domainId: userId};
    const userDocument = await this.userSchema.findOne(query);

    return !!userDocument;
  }

  public async save(user: User): Promise<User> {
    const query = {domainId: user.id.toString()};

    const userDocument = await this.userSchema.findOne(query);

    if (userDocument === null) {
      const rawUser: any = UserMap.toPersistence(user);
      const userCreated = await this.userSchema.create(rawUser);
      return UserMap.toDomain(userCreated);
    }

    if (user.firstName) userDocument.firstName = user.firstName;
    if (user.lastName) userDocument.lastName = user.lastName;
    if (user.email) userDocument.email = user.email;
    if (user.phone) userDocument.phone = user.phone;
    if (user.nif) userDocument.nif = user.nif;
    if (user.role) userDocument.role = user.role;
    await userDocument.save();

    return user;
  }

  public async findByEmail(email: UserEmail | string): Promise<User> {
    const query = {email: email.toString()};
    const userRecord = await this.userSchema.findOne(query);

    return UserMap.toDomain(userRecord);
  }

  public async findById(userId: string): Promise<User> {
    const query = {domainId: userId};
    const userRecord = await this.userSchema.findOne(query);

    return UserMap.toDomain(userRecord);
  }

  public async delete(userId: string): Promise<User> {
    const query = {domainId: userId};
    const userRecord = await this.userSchema.findOneAndDelete(query);

    return UserMap.toDomain(userRecord);
  }
}
