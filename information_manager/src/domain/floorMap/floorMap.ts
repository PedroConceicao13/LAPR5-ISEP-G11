import { UniqueEntityID } from "../../core/domain/UniqueEntityID";
import { AggregateRoot } from "../../core/domain/AggregateRoot";
import { Result } from "../../core/logic/Result";
import { Guard } from "../../core/logic/Guard";

interface MapSizeProps {
  width: number;
  depth: number;
}

interface MapProps {
  size: MapSizeProps;
  map: string[][];
  exits: string[][];
  elevators: string[];
  exitLocation: string[];
}

interface FloorMapProps {
  floorId: string;
  map: MapProps;
}

export class FloorMap extends AggregateRoot<FloorMapProps> {
  get id(): UniqueEntityID {
    return this._id;
  }

  get floorId(): string {
    return this.props.floorId;
  }

  get map(): MapProps {
    return this.props.map;
  }

  private constructor(props: FloorMapProps, id?: UniqueEntityID) {
    super(props, id);
  }

  public static create(props: FloorMapProps, id?: UniqueEntityID): Result<FloorMap> {
    const guardedProps = [
      { argument: props.floorId, argumentName: "floorId" },
      { argument: props.map, argumentName: "map" }
    ];

    const guardResult = Guard.againstNullOrUndefinedBulk(guardedProps);
    if (!guardResult.succeeded) {
      return Result.fail<FloorMap>(guardResult.message);
    }

    const floorMap = new FloorMap(props, id);
    return Result.ok<FloorMap>(floorMap);
  }
}
