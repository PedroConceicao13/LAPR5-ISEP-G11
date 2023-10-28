import {AggregateRoot} from "../core/domain/AggregateRoot";
import {UniqueEntityID} from "../core/domain/UniqueEntityID";
import {RobotStatus} from "./RobotStatus";
import {Guard} from "../core/logic/Guard";
import {Result} from "../core/logic/Result";
import IRobotDTO from "../dto/IRobotDTO";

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
    if (Robot.validateNickname(value)) {
      this.props.nickname = value;
    }
  }

  set serialNumber(value: string) {
    if (Robot.validateSerialNumber(value)) {
      this.props.serialNumber = value;
    }
  }

  set code(value: string) {
    if (Robot.validateCode(value)) {
      this.props.code = value;
    }
  }

  set description(value: string) {
    if (Robot.validateDescription(value)) {
      this.props.description = value;
    }
  }

  set status(value: RobotStatus) {
    if (value !== null) {
      this.props.status = value;
    }
  }

  set robotTypeId(value: string) {
    if (Robot.validateRobotTypeId(value)) {
      this.props.robotTypeId = value;
    }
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
      return Result.fail<Robot>(guardResult.message);
    }

    if (Robot.validateRobotTypeId(robotDTO.robotTypeId) === false) {
    return Result.fail<Robot>("Invalid robot type id");
    }

    if (Robot.validateNickname(robotDTO.nickname) === false) {
      return Result.fail<Robot>("Invalid nickname");
    }

    if (Robot.validateSerialNumber(robotDTO.serialNumber) === false) {
      return Result.fail<Robot>("Invalid serial number");
    }

    if (Robot.validateCode(robotDTO.code) === false) {
      return Result.fail<Robot>("Invalid code");
    }

    if (robotDTO.description && Robot.validateDescription(robotDTO.description) === false) {
      return Result.fail<Robot>("Invalid description");
    }

    const robot = new Robot({
      nickname: robotDTO.nickname,
      serialNumber: robotDTO.serialNumber,
      code: robotDTO.code,
      status: RobotStatus.ENABLED,
      robotTypeId: robotDTO.robotTypeId,
      description: robotDTO.description
    }, id);

    return Result.ok<Robot>(robot);
  }

  public disable(): Result<Robot> {
    this.props.status = RobotStatus.DISABLED;
    return Result.ok<Robot>(this);
  }

  private static validateRobotTypeId(robotTypeId: string): boolean {
    return robotTypeId !== null && robotTypeId?.trim().length !== 0;
  }

  private static validateNickname(nickname: string): boolean {
    return nickname !== null && nickname?.length <= 30 && nickname?.trim().length !== 0;
  }

  private static validateSerialNumber(serialNumber: string): boolean {
    return serialNumber !== null && serialNumber?.length <= 50 && serialNumber?.trim().length !== 0;
  }

  private static validateCode(code: string): boolean {
    return code !== null && code?.length <= 30 && code?.trim().length !== 0;
  }

  private static validateDescription(description: string): boolean {
    return description !== null && description?.length <= 255 && description?.trim().length !== 0;
  }
}
