import { Inject, Service } from "typedi";

import { Document, Model } from "mongoose";
import { IUserPersistence } from "../dataschema/IUserPersistence";

import IUserRepo from "../services/IRepos/IUserRepo";
import { User } from "../domain/user/user";
import { UserEmail } from "../domain/user/userEmail";
import { UserMap } from "../mappers/UserMap";

@Service()
export default class UserRepo implements IUserRepo {
  private models: any;

  constructor(
    @Inject("userSchema") private userSchema: Model<IUserPersistence & Document>,
    @Inject("logger") private logger
  ) {
  }

  private createBaseQuery(): any {
    return {
      where: {}
    };
  }

  public async exists(userId: string): Promise<boolean> {
    const query = { domainId: userId };
    const userDocument = await this.userSchema.findOne(query);

    return !!userDocument === true;
  }

  public async save(user: User): Promise<User> {
    const query = { domainId: user.id.toString() };

    const userDocument = await this.userSchema.findOne(query);

    try {
      if (userDocument === null) {
        const rawUser: any = UserMap.toPersistence(user);

        const userCreated = await this.userSchema.create(rawUser);

        return UserMap.toDomain(userCreated);
      } else {
        userDocument.firstName = user.firstName;
        userDocument.lastName = user.lastName;
        await userDocument.save();

        return user;
      }
    } catch (err) {
      throw err;
    }
  }

  public async findByEmail(email: UserEmail | string): Promise<User> {
    const query = { email: email.toString() };
    const userRecord = await this.userSchema.findOne(query);

    if (userRecord != null) {
      return UserMap.toDomain(userRecord);
    } else
      return null;
  }

  public async findById(userId: string): Promise<User> {
    const query = { domainId: userId };
    const userRecord = await this.userSchema.findOne(query);

    if (userRecord != null) {
      return UserMap.toDomain(userRecord);
    } else
      return null;
  }
}
