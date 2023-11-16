import IPassageRepo from "../services/IRepos/IPassageRepo";
import { Inject, Service } from "typedi";
import { Document, FilterQuery, Model } from "mongoose";
import { IPassagePersistence } from "../dataschema/IPassagePersistence";
import { Passage } from "../domain/passage/passage";
import { PassageMap } from "../mappers/PassageMap";

@Service()
export default class PassageRepo implements IPassageRepo {
  constructor(
    @Inject('passageSchema') private passageSchema: Model<IPassagePersistence & Document>,
  ) {
  }

  public async exists(passage: Passage): Promise<boolean> {
    const query = {domainId: passage.id.toString()};
    const passageDocument = await this.passageSchema.findOne(query as FilterQuery<IPassagePersistence & Document>);

    return !!passageDocument;
  }

  public async save(passage: Passage): Promise<Passage> {
    const query = {domainId: passage.id.toString()};

    const passageDocument = await this.passageSchema.findOne(query);

    if (passageDocument === null) {
      const rawPassage: any = PassageMap.toPersistence(passage);
      const passageCreated = await this.passageSchema.create(rawPassage);
      return PassageMap.toDomain(passageCreated);
    }

    if (passage.floorAId) passageDocument.floorAId = passage.floorAId;
    if (passage.floorBId) passageDocument.floorBId = passage.floorBId;
    await passageDocument.save();
    return passage;
  }

  public async findAll(): Promise<Passage[]> {
    const passages = await this.passageSchema.find();
    return passages.map((passage) => PassageMap.toDomain(passage));
  }

  public async findById(passageId: string): Promise<Passage> {
    const query = {domainId: passageId};
    const passage = await this.passageSchema.findOne(query as FilterQuery<IPassagePersistence & Document>);

    return PassageMap.toDomain(passage);
  }

  public async findByFloors(floorAId: string, floorBId: string): Promise<Passage> {
    const query = {floorAId, floorBId};
    const passage = await this.passageSchema.findOne(query as FilterQuery<IPassagePersistence & Document>);

    return PassageMap.toDomain(passage);
  }
}
