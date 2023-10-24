import IPassageRepo from "../services/IRepos/IPassageRepo";
import {Inject, Service} from "typedi";
import {Document, FilterQuery, Model} from "mongoose";
import {IPassagePersistence} from "../dataschema/IPassagePersistence";
import {Passage} from "../domain/passage";
import {PassageId} from "../domain/passageId";
import {PassageMap} from "../mappers/PassageMap";

@Service()
export default class PassageRepo implements IPassageRepo {
  constructor(
    @Inject('passageSchema') private passageSchema: Model<IPassagePersistence & Document>,
  ) {}

  public async exists(passage: Passage): Promise<boolean> {
    const idX = passage.id instanceof PassageId ? (<PassageId>passage.id).toValue() : passage.id;

    const query = { domainId: idX };
    const passageDocument = await this.passageSchema.findOne(query as FilterQuery<IPassagePersistence & Document>);

    return !!passageDocument;
  }

  public async save(passage: Passage): Promise<Passage> {
    const query = { domainId: passage.id.toString() };

    const passageDocument = await this.passageSchema.findOne(query);

    if (passageDocument === null) {
      const rawPassage: any = PassageMap.toPersistence(passage);
      const passageCreated = await this.passageSchema.create(rawPassage);
      return PassageMap.toDomain(passageCreated);
    }

    if (passage.buildingA) passageDocument.buildingA = passage.buildingA;
    if (passage.floorA) passageDocument.floorA = passage.floorA;
    if (passage.buildingB) passageDocument.buildingB = passage.buildingB;
    if (passage.floorB) passageDocument.floorB = passage.floorB;
    passageDocument.save();
    return passage;
  }

  public async findAll(): Promise<Passage[]> {
    const floors = await this.passageSchema.find();
    return floors.map((floor) => PassageMap.toDomain(floor));
  }

  public async findById(passageId: string): Promise<Passage> {
    const query = { domainId: passageId };
    const floor = await this.passageSchema.findOne(query as FilterQuery<IPassagePersistence & Document>);

    return PassageMap.toDomain(floor);
  }
}
