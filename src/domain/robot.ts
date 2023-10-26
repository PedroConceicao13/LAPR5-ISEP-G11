import { AggregateRoot } from "../core/domain/AggregateRoot";
import { UniqueEntityID } from "../core/domain/UniqueEntityID";
import { RobotStatus } from "./RobotStatus";
import { Guard } from "../core/logic/Guard";
import { Result } from "../core/logic/Result";
import IRobotDTO from "../dto/IRobotDTO";
import { RobotId } from "./RobotId";

interface RobotProps {
  nickname: string;
  serialNumber: string;
  code: string;
  description?: string;
  status: RobotStatus;
  robotTypeId: string;
}

export class Robot extends AggregateRoot<RobotProps> {

  get id(): UniqueEntityID {
    return this._id;
  }

  get robotId(): RobotId {
    return this.id;
  }

  get nickname(): string {
    return this.props.nickname;
  }

  get serialNumber(): string {
    return this.props.serialNumber;
  }

  get code(): string {
    return this.props.code;
  }

  get description(): string {
    return this.props.description;
  }

  get status(): RobotStatus {
    return this.props.status;
  }

  get robotTypeId(): string {
    return this.props.robotTypeId;
  }

  set nickname(value: string) {
    this.props.nickname = value;
  }

  set serialNumber(value: string) {
    this.props.serialNumber = value;
  }

  set code(value: string) {
    this.props.code = value;
  }

  set description(value: string) {
    this.props.description = value;
  }

  set status(value: RobotStatus) {
    this.props.status = value;
  }

  set robotTypeId(value: string) {
    this.props.robotTypeId = value;
  }

  private constructor(props: RobotProps, id?: UniqueEntityID) {
    super(props, id);
  }

  public static create(robotDTO: IRobotDTO, id?: UniqueEntityID): Result<Robot> {

    const guardedProps = [
      { argument: robotDTO.nickname, argumentName: "nickname" },
      { argument: robotDTO.serialNumber, argumentName: "serialNumber" },
      { argument: robotDTO.code, argumentName: "code" },
      { argument: robotDTO.robotTypeId, argumentName: "robotTypeId" }
    ];

    const guardResult = Guard.againstNullOrUndefinedBulk(guardedProps);

    if (!guardResult.succeeded) {
      console.log("estou aqui");
      return Result.fail<Robot>(guardResult.message);
    } else {
      const robot = new Robot({
          nickname: robotDTO.nickname,
          serialNumber: robotDTO.serialNumber,
          code: robotDTO.code,
          status: RobotStatus.ENABLED,
          robotTypeId: robotDTO.robotTypeId
      }, id);

      return Result.ok<Robot>(robot);
    }
  }
}



