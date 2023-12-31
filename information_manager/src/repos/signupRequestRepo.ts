import ISignupRequestRepo from "../services/IRepos/ISignupRequestRepo";
import {SignupRequest} from "../domain/user/signupRequest";
import {Inject, Service} from "typedi";
import {Model} from "mongoose";
import {ISignupRequestPersistence} from "../dataschema/ISignupRequestPersistence";
import {SignupRequestMap} from "../mappers/SignupRequestMap";
import config from "../../config";

@Service()
export default class SignupRequestRepo implements ISignupRequestRepo {
  constructor(
    @Inject(config.schemas.signupRequest.name) private signupRequestSchema: Model<ISignupRequestPersistence & Document>,
    @Inject("logger") private logger
  ) {
  }

  public async exists(requestId: string): Promise<boolean> {
    const query = {domainId: requestId};
    const signupRequestDocument = await this.signupRequestSchema.findOne(query);

    return !!signupRequestDocument;
  }

  public async save(signupRequest: SignupRequest): Promise<SignupRequest> {
    const query = {domainId: signupRequest.id.toString()};
    const signupRequestDocument = await this.signupRequestSchema.findOne(query);

    if (signupRequestDocument === null) {
      const rawSignupRequest: any = SignupRequestMap.toPersistence(signupRequest);
      const signupRequestCreated = await this.signupRequestSchema.create(rawSignupRequest);
      return SignupRequestMap.toDomain(signupRequestCreated);
    }

    if (signupRequest.firstName) signupRequestDocument.firstName = signupRequest.firstName;
    if (signupRequest.lastName) signupRequestDocument.lastName = signupRequest.lastName;
    if (signupRequest.email) signupRequestDocument.email = signupRequest.email;
    if (signupRequest.phone) signupRequestDocument.phone = signupRequest.phone;
    if (signupRequest.nif) signupRequestDocument.nif = signupRequest.nif;
    if (signupRequest.password) signupRequestDocument.password = signupRequest.password;
    await signupRequestDocument.save();

    return signupRequest;
  }

  public async delete(id: string): Promise<boolean> {
    const query = {domainId: id};
    return !!(await this.signupRequestSchema.deleteOne(query));
  }

  public async findById(id: string): Promise<SignupRequest> {
    const query = {domainId: id};
    const signupRequestDocument = await this.signupRequestSchema.findOne(query);

    return SignupRequestMap.toDomain(signupRequestDocument);
  }

  public async findByEmail(email: string): Promise<SignupRequest> {
    const query = {email: email};
    const signupRequestDocument = await this.signupRequestSchema.findOne(query);

    return SignupRequestMap.toDomain(signupRequestDocument);
  }

  public async findAll(): Promise<SignupRequest[]> {
    const signupRequestDocument = await this.signupRequestSchema.find();

    return await Promise.all(signupRequestDocument.map((item) => SignupRequestMap.toDomain(item)));
  }
}
