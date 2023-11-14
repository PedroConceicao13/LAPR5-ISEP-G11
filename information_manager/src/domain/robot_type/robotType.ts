import { AggregateRoot } from "../../core/domain/AggregateRoot";
import { UniqueEntityID } from "../../core/domain/UniqueEntityID";
import { TaskType } from "./taskType";
import IRobotTypeDTO from "../../dto/IRobotTypeDTO";
import { Guard } from "../../core/logic/Guard";
import { Result } from "../../core/logic/Result";
import { RobotTypeBrand } from "./robotTypeBrand";
import { RobotTypeModel } from "./robotTypeModel";
import { RobotTypeCode } from "./robotTypeCode";


interface RobotTypeProps {
  code: RobotTypeCode;
  brand: RobotTypeBrand;
  model: RobotTypeModel;
  taskType: TaskType[];
}

export class RobotType extends AggregateRoot<RobotTypeProps> {
  get domainId(): UniqueEntityID {
    return this._id;
  }

  get code(): string {
    return this.props.code.value;
  }

  set code(value: string) {
    this.props.code = RobotTypeCode.valueOf(value);
  }

  get brand(): string {
    return this.props.brand.value;
  }

  set brand(value: string) {
    this.props.brand = RobotTypeBrand.valueOf(value);
  }

  get model(): string {
    return this.props.model.value;
  }

  set model(value: string) {
    this.props.model = RobotTypeModel.valueOf(value);
  }

  get taskType(): TaskType[] {
    return this.props.taskType;
  }

  set taskType(value: TaskType[]) {
    this.props.taskType = value;
  }

  private constructor(props: RobotTypeProps, id?: UniqueEntityID) {
    super(props, id);
  }

  public static create(robotTypeDTO: IRobotTypeDTO, id?: UniqueEntityID): Result<RobotType> {
    const guardedProps = [
      { argument: robotTypeDTO.code, argumentName: "code" },
      { argument: robotTypeDTO.brand, argumentName: "brand" },
      { argument: robotTypeDTO.model, argumentName: "model" },
      { argument: robotTypeDTO.taskType, argumentName: "taskType" }
    ];

    const guardResult = Guard.againstNullOrUndefinedBulk(guardedProps);
    if (!guardResult.succeeded) return Result.fail<RobotType>(guardResult.message);

    try {
      const robotType = new RobotType({
        code: RobotTypeCode.valueOf(robotTypeDTO.code),
        brand: RobotTypeBrand.valueOf(robotTypeDTO.brand),
        model: RobotTypeModel.valueOf(robotTypeDTO.model),
        taskType: robotTypeDTO.taskType
      }, id);
      return Result.ok<RobotType>(robotType);
    } catch (error) {
      return Result.fail<RobotType>(error.message);
    }
  }
}
