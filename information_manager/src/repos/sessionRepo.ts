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

    if (!sessionDocument) return false;

    // Delete session if expired
    const session = await SessionMap.toDomain(sessionDocument);
    if (session.expired()) {
      await this.delete(session);
      return false;
    }

    return true;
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

  public async findByUserId(userId: string): Promise<Session> {
    const query = { userId: userId };
    const sessionRecord = await this.sessionSchema.findOne(query);
    const session = await SessionMap.toDomain(sessionRecord);

    // Delete session if expired
    if (session.expired) {
      await this.delete(session)
      return null;
    }

    return session;
  }

  public async delete(session: Session): Promise<void> {
    const query = { userId: session.userId };
    await this.sessionSchema.deleteOne(query);
  }
}
