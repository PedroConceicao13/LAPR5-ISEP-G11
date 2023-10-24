import {AggregateRoot} from "../core/domain/AggregateRoot";
import {UniqueEntityID} from "../core/domain/UniqueEntityID";
import {Result} from "../core/logic/Result";

interface PassageProps {
  buildingA : string;
  floorA : number;
  buildingB : string;
  floorB : number;
}

export class Passage extends AggregateRoot<PassageProps>{
  get id(): UniqueEntityID {
    return this._id;
  }

  get buildingA() {
    return this.props.buildingA;
  }

  set buildingA(buildingA: string) {
    if (buildingA === null) return;
    this.props.buildingA = buildingA;
  }

  get floorA() {
    return this.props.floorA;
  }

  set floorA(floorA: number) {
    if (floorA === null) return;
    this.props.floorA = floorA;
  }

  get buildingB() {
    return this.props.buildingB;
  }

  set buildingB(buildingB: string) {
    if (buildingB === null) return;
    this.props.buildingB = buildingB;
  }

  get floorB() {
    return this.props.floorB;
  }

  set floorB(floorB: number) {
    if (floorB === null) return;
    this.props.floorB = floorB;
  }

  private constructor(props: PassageProps, id?: UniqueEntityID) {
    super(props, id);
  }

  public static create(props: PassageProps, id?: UniqueEntityID): Result<Passage> {
    const buildingA = props.buildingA;
    const floorA = props.floorA;
    const buildingB = props.buildingB;
    const floorB = props.floorB;

    if (!buildingA) return Result.fail<Passage>("Passage must have a building A");
    if (!floorA) return Result.fail<Passage>("Passage must have a floor from building A");
    if (!buildingB) return Result.fail<Passage>("Passage must have a building B");
    if (!floorB) return Result.fail<Passage>("Passage must have a floor from building B");

    return Result.ok<Passage>(new Passage(props, id));
  }

  public edit(props: PassageProps): Result<Passage> {
    if (props.buildingA != null) this.buildingA = props.buildingA;
    if (props.floorA != null) this.floorA = props.floorA;
    if (props.buildingB != null) this.buildingB = props.buildingB;
    if (props.floorB != null) this.floorB = props.floorB;

    return Result.ok<Passage>(this);
  }
}
