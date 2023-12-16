import ISessionRepo from "../services/IRepos/ISessionRepo";
import {Inject, Service} from "typedi";
import config from "../../config";
import {FilterQuery, Model} from "mongoose";
import {ISessionPersistence} from "../dataschema/ISessionPersistence";
import {Session} from "../domain/user/session";
import {SessionMap} from "../mappers/SessionMap";

@Service()
/**
 * Repository for the Session entity
 *
 * As the session is a special entity, it cannot be edited and
 * is read-only (Session itself is immutable)
 */
export default class SessionRepo implements ISessionRepo {
  constructor(
    @Inject(config.schemas.session.name) private sessionSchema: Model<ISessionPersistence & Document>
  ) {
  }

  public async exists(userId: string): Promise<boolean> {
    const query = { userId: userId };
    const sessionDocument = await this.sessionSchema.findOne(query as FilterQuery<ISessionPersistence & Document>);
    return !!sessionDocument;
  }

  public async save(session: Session): Promise<Session> {
    const query = { userId: session.userId };
    const sessionDocument = await this.sessionSchema.findOne(query);

    // Cannot be edited
    if (sessionDocument !== null) throw new Error("Session cannot be modified");

    const rawSession: any = SessionMap.toPersistence(session);
    const sessionCreated = await this.sessionSchema.create(rawSession);
    return SessionMap.toDomain(sessionCreated);
  }

  //TODO: Implement delete for session expiration

  public async findByUserId(userId: string): Promise<Session> {
    const query = { userId: userId };
    const sessionRecord = await this.sessionSchema.findOne(query);
    return SessionMap.toDomain(sessionRecord);
  }
}
