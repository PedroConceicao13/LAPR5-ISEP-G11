import {Session} from "../../domain/user/session";
import {Repo} from "../../core/infra/Repo";

export default interface ISessionRepo extends Repo<Session> {
  findByUserId(userId: string): Promise<Session>;
  delete(session: Session): Promise<void>;
}
