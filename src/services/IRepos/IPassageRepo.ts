import {Passage} from "../../domain/passage";
import {Repo} from "../../core/infra/Repo";

export default interface IPassageRepo extends Repo<Passage> {
  save(passage: Passage): Promise<Passage>;
}
