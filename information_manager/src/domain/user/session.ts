import {AggregateRoot} from "../../core/domain/AggregateRoot";
import {UniqueEntityID} from "../../core/domain/UniqueEntityID";
import {Result} from "../../core/logic/Result";
import jwt from "jsonwebtoken";
import config from "../../../config";
import {ISessionDTO} from "../../dto/ISessionDTO";

interface SessionProps {
  readonly userId: string;
  readonly token: string;
  readonly expirationDate: Date;
}

export class Session extends AggregateRoot<SessionProps> {
  get id(): UniqueEntityID {
    return this._id;
  }

  get userId(): string {
    return this.props.userId;
  }

  get token(): string {
    return this.props.token;
  }

  get expirationDate(): string {
    return this.props.expirationDate.toString();
  }

  constructor(props: SessionProps, id?: UniqueEntityID) {
    super(props, id);
  }

  public static create(props: ISessionDTO, id?: UniqueEntityID): Result<Session> {
    try {
      if (!props.userId) return Result.fail<Session>("User id must be provided");

      return Result.ok<Session>(new Session({
        userId: props.userId,
        token: props.token ?? this.generateToken(props.userId),
        expirationDate: props.expirationDate ? new Date(props.expirationDate) : this.generateExpirationDate(60)
      }, id));
    } catch (e) {
      return Result.fail(e.message);
    }
  }

  private static generateToken(userId: string) {
    return jwt.sign(
      {
        id: userId
      },
      config.jwtSecret,
    );
  }

  /**
   * Generates the session expiration date given a number of minutes
   *
   * @param minutes
   * @private
   */
  private static generateExpirationDate(minutes: number) {
    if (!minutes) throw new Error("Minutes must be provided");
    if (minutes < 0) throw new Error("Minutes must be a positive number");

    const today = new Date();
    const exp = new Date(today);
    exp.setTime(today.getTime() + (minutes * 60 * 1000));
    return exp;
  }

  public expired() {
    return this.props.expirationDate < new Date();
  }
}
