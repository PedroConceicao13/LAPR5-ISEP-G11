import {Mapper} from "../core/infra/Mapper";
import {Session} from "../domain/user/session";

export class SessionMap extends Mapper<Session> {
  public static async toDomain(raw: any): Promise<Session> {
    if (raw == null) return null;

    const sessionOrError = Session.create(
      {
        userId: raw.userId,
        token: raw.token,
        expirationDate: raw.expirationDate
      },
      raw.id
    );

    if (sessionOrError.isFailure) console.log(sessionOrError.error);

    return sessionOrError.isSuccess ? sessionOrError.getValue() : null;
  }

  public static toPersistence(session: Session): any {
    if (session == null) return null;

    return {
      userId: session.userId,
      token: session.token,
      expirationDate: session.expirationDate
    };
  }
}
