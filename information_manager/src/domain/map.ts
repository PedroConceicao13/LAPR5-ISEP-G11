import {AggregateRoot} from "../core/domain/AggregateRoot";
import {UniqueEntityID} from "../core/domain/UniqueEntityID";
import {Guard} from "../core/logic/Guard";
import {Result} from "../core/logic/Result";

interface MapProps {
  floorId: string;
  map: string[][];
}

export class Map extends AggregateRoot<MapProps> {
  get id() {
    return this._id;
  }

  get floorId() {
    return this.props.floorId;
  }

  get map() {
    return this.props.map;
  }

  private constructor(props: MapProps, id?: UniqueEntityID) {
    super(props, id);
  }

  public static import(props: MapProps, id?: UniqueEntityID) {
    const guardedProps = [
      {argument: props.floorId, argumentName: 'floorId'},
      {argument: props.map, argumentName: 'map'}
    ]

    const guardResult = Guard.againstNullOrUndefinedBulk(guardedProps);
    if (!guardResult.succeeded) {
      return Result.fail<Map>(guardResult.message);
    }

    return Result.ok<Map>(new Map(props, id));
  }
}
