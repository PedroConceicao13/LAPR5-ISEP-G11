import {AggregateRoot} from "../../core/domain/AggregateRoot";
import {UniqueEntityID} from "../../core/domain/UniqueEntityID";
import {Result} from "../../core/logic/Result";
import {Guard} from "../../core/logic/Guard";

interface PassageProps {
  floorAId: string;
  floorBId: string;
}

export class Passage extends AggregateRoot<PassageProps> {
  get id(): UniqueEntityID {
    return this._id;
  }

  get floorAId(): string {
    return this.props.floorAId;
  }

  get floorBId(): string {
    return this.props.floorBId;
  }

  set floorAId(value: string) {
    this.props.floorAId = value;
  }

  set floorBId(value: string) {
    this.props.floorBId = value;
  }

  private constructor(props: PassageProps, id?: UniqueEntityID) {
    super(props, id);
  }

  public static create(props: PassageProps, id?: UniqueEntityID): Result<Passage> {
    const guardedProps = [
      {argument: props.floorAId, argumentName: 'floorAId'},
      {argument: props.floorBId, argumentName: 'floorBId'}
    ]

    const guardResult = Guard.againstNullOrUndefinedBulk(guardedProps);
    if (!guardResult.succeeded) {
      return Result.fail<Passage>(guardResult.message);
    }

    return Result.ok<Passage>(new Passage(props, id));
  }

  public edit(props: PassageProps): Result<Passage> {
    if (props.floorAId) this.floorAId = props.floorAId;
    if (props.floorBId) this.floorBId = props.floorBId;

    return Result.ok<Passage>(this);
  }
}
