import {Inject, Service} from "typedi";
import ISignupRequestRegistryRepo from "../services/IRepos/ISignupRequestRegistryRepo";
import config from "../../config";
import {Model} from "mongoose";
import {ISignupRequestRegistryPersistence} from "../dataschema/ISignupRequestRegistryPersistence";
import {SignupRequestRegistry} from "../domain/user/signupRequestRegistry";
import {SignupRequestRegistryMap} from "../mappers/SignupRequestRegistryMap";

@Service()
export default class SignupRequestRegistryRepo implements ISignupRequestRegistryRepo {
  constructor(
    @Inject(config.schemas.signupRequestRegistry.name) private signupRequestRegistrySchema: Model<ISignupRequestRegistryPersistence & Document>,
  ) {
  }

  public async exists(id: string): Promise<boolean> {
    const query = {domainId: id};
    const signupRequestRegistryDocument = await this.signupRequestRegistrySchema.findOne(query);

    return !!signupRequestRegistryDocument;
  }

  public async delete(id: string): Promise<boolean> {
    const query = {domainId: id};
    return !!(await this.signupRequestRegistrySchema.deleteOne(query));
  }

  public async findAll(): Promise<SignupRequestRegistry[]> {
    const signupRequestRegistryDocuments = await this.signupRequestRegistrySchema.find();
    return await Promise.all(signupRequestRegistryDocuments.map((item) => SignupRequestRegistryMap.toDomain(item)));
  }

  public async findByEmail(email: string): Promise<SignupRequestRegistry> {
    const query = {email: email};
    const signupRequestRegistryDocument = await this.signupRequestRegistrySchema.findOne(query);

    return SignupRequestRegistryMap.toDomain(signupRequestRegistryDocument);
  }

  public async findById(id: string): Promise<SignupRequestRegistry> {
    const query = {domainId: id};
    const signupRequestRegistryDocument = await this.signupRequestRegistrySchema.findOne(query);

    return SignupRequestRegistryMap.toDomain(signupRequestRegistryDocument);
  }

  public async save(signupRequestRegistry: SignupRequestRegistry): Promise<SignupRequestRegistry> {
    const query = {domainId: signupRequestRegistry.id.toString()};
    const signupRequestRegistryDocument = await this.signupRequestRegistrySchema.findOne(query);

    if (signupRequestRegistryDocument === null) {
      const rawSignupRequestRegistry: any = SignupRequestRegistryMap.toPersistence(signupRequestRegistry);
      const signupRequestRegistryCreated = await this.signupRequestRegistrySchema.create(rawSignupRequestRegistry);
      return SignupRequestRegistryMap.toDomain(signupRequestRegistryCreated);
    }

    // This registry can't be edited
    return signupRequestRegistry;
  }
}
