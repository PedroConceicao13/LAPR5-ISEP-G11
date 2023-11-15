import { AggregateRoot } from "../../core/domain/AggregateRoot";
import { UniqueEntityID } from "../../core/domain/UniqueEntityID";
import { RobotStatus } from "./RobotStatus";
import { Guard } from "../../core/logic/Guard";
import { Result } from "../../core/logic/Result";
import IRobotDTO from "../../dto/IRobotDTO";
import { RobotNickname } from "./robotNickname";
import { RobotCode } from "./robotCode";
import { Description } from "../value_objects/description";
import { RobotSerialNumber } from "./robotSerialNumber";
import { RobotTypeCode } from "../robot_type/robotTypeCode";

interface RobotProps {
  nickname: RobotNickname;
  serialNumber: RobotSerialNumber;
  code: RobotCode;
  description?: Description;
  status: RobotStatus;
  robotTypeCode: RobotTypeCode;
}

export class Robot extends AggregateRoot<RobotProps> {

  get id(): UniqueEntityID {
    return this._id;
  }

  get nickname(): string {
    return this.props.nickname.value;
  }

  get serialNumber(): string {
    return this.props.serialNumber.value;
  }

  get code(): string {
    return this.props.code.value;
  }

  get description(): string {
    return this.props.description.value;
  }

  get status(): RobotStatus {
    return this.props.status;
  }

  get robotTypeCode(): string {
    return this.props.robotTypeCode.value;
  }

  private constructor(props: { serialNumber: RobotSerialNumber; code: RobotCode; nickname: RobotNickname; robotTypeCode: RobotTypeCode; description: Description; status: RobotStatus }, id?: UniqueEntityID) {
    super(props, id);
  }

  public static create(robotDTO: IRobotDTO, id?: UniqueEntityID): Result<Robot> {
    if (!robotDTO) return Result.fail<Robot>("RobotDTO can't be null or undefined");

    const guardedProps = [
      { argument: robotDTO.nickname, argumentName: "nickname" },
      { argument: robotDTO.serialNumber, argumentName: "serialNumber" },
      { argument: robotDTO.code, argumentName: "code" },
      { argument: robotDTO.robotTypeCode, argumentName: "robotTypeCode" }
    ];

    const guardResult = Guard.againstNullOrUndefinedBulk(guardedProps);
    if (!guardResult.succeeded) return Result.fail<Robot>(guardResult.message);

    if (robotDTO.robotTypeCode === undefined || robotDTO.robotTypeCode === null) return Result.fail<Robot>("Robot type id can't be empty");

    if(robotDTO.status === undefined || robotDTO.status === null) robotDTO.status = RobotStatus.ENABLED;

    try {
      const robot = new Robot({
        nickname: RobotNickname.valueOf(robotDTO.nickname),
        serialNumber: RobotSerialNumber.valueOf(robotDTO.serialNumber),
        code: RobotCode.valueOf(robotDTO.code),
        status: robotDTO.status as RobotStatus,
        robotTypeCode: RobotTypeCode.valueOf(robotDTO.robotTypeCode),
        description: Description.valueOf(robotDTO.description)
      }, id);

      return Result.ok<Robot>(robot);
    } catch (e) {
      return Result.fail<Robot>(e);
    }
  }

  public disable(): Result<Robot> {
    this.props.status = RobotStatus.DISABLED;
    return Result.ok<Robot>(this);
  }

  // Enable the robot to have the switch
  public enable(): Result<Robot> {
    this.props.status = RobotStatus.ENABLED;
    return Result.ok<Robot>(this);
  }
}
