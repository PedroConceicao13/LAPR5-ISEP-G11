import {Passage} from "../../domain/passage/passage";
import {Repo} from "../../core/infra/Repo";

export default interface IPassageRepo extends Repo<Passage> {
  save(passage: Passage): Promise<Passage>;
  exists(passageId: string): Promise<boolean>;
  findById(passageId: string): Promise<Passage>;
  findAll(): Promise<Passage[]>;
  findByFloors(floorAId: string, floorBId: string): Promise<Passage>;
}
