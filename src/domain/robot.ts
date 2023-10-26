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
    if (value.length > 30) {
      Result.fail<Robot>("Invalid nickname");
    }
    this.props.nickname = value;
  }

  set serialNumber(value: string) {
    if (value.length > 50) {
      Result.fail<Robot>("Invalid serial number");
    }
    this.props.serialNumber = value;
  }

  set code(value: string) {
    if (value.length > 30) {
      Result.fail<Robot>("Invalid code");
    }
    this.props.code = value;
  }

  set description(value: string) {
    if (value.length > 255) {
      Result.fail<Robot>("Invalid description");
    }
    this.props.description = value;
  }

  set status(value: RobotStatus) {
    if(!Object.values(RobotStatus).includes(value)){
      Result.fail<Robot>("Invalid status");
    }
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

    if(robotDTO.nickname.length > 30){
      return Result.fail<Robot>("Invalid nickname");
    }

    if(robotDTO.serialNumber.length > 50){
      return Result.fail<Robot>("Invalid serial number");
    }

    if(robotDTO.code.length > 30){
      return Result.fail<Robot>("Invalid code");
    }

    if(robotDTO.description && robotDTO.description.length > 255){
      return Result.fail<Robot>("Invalid description");
    }

      if (!guardResult.succeeded) {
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

  public static disable(robot: Robot): Result<Robot> {
    robot.props.status = RobotStatus.DISABLED;
    return Result.ok<Robot>(robot);
  }
}



