import { AggregateRoot } from "../core/domain/AggregateRoot";
import { UniqueEntityID } from "../core/domain/UniqueEntityID";
import { TaskType } from "../domain/taskType";
import { RobotTypeId } from "../domain/robotTypeId";
import IRobotTypeDTO from "../dto/IRobotTypeDTO";
import { Guard } from "../core/logic/Guard";
import { Result } from "../core/logic/Result";



interface RobotTypeProps {
    description: string;
    brand: string;
    model: string;
    taskType: TaskType[];
}
export class RobotType extends AggregateRoot<RobotTypeProps>{
    get id(): UniqueEntityID {
        return this._id;
    }

    get robotTypeId(): RobotTypeId {
        return new RobotTypeId(this.id.toValue());
    }

    get description(): string {
        return this.props.description;
    }

    set description(value: string) {
        if (value.length > 25) {
            throw new Error("Description must be 25 characteres or less.");
        }
        this.props.description = value;
    }

    get brand(): string {
        return this.props.brand;
    }

    set brand(value: string) {
        if (value.length > 50) {
            throw new Error("Brand must be 50 characteres or less.");
        }
        this.props.brand = value;
    }

    get model(): string {
        return this.props.model;
    }

    set model(value: string) {
        if (value.length > 100) {
            throw new Error("Model must be 100 characteres or less.");
        }
        this.props.model = value;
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

    public static create (robotTypeDTO: IRobotTypeDTO, id?: UniqueEntityID): Result<RobotType> {
        const guardedProps = [
            { argument: robotTypeDTO.description, argumentName: 'description' },
            { argument: robotTypeDTO.brand, argumentName: 'brand' },
            { argument: robotTypeDTO.model, argumentName: 'model' },
            { argument: robotTypeDTO.taskType, argumentName: 'taskType' }
        ];

        const guardResult = Guard.againstNullOrUndefinedBulk(guardedProps);

        if (robotTypeDTO.description.length > 25) {
            return Result.fail<RobotType>("Description must be 25 characteres or less.");
        }
        if (robotTypeDTO.brand.length > 50) {
            return Result.fail<RobotType>("Brand must be 50 characteres or less.");
        }
        if (robotTypeDTO.model.length > 100) {
            return Result.fail<RobotType>("Model must be 100 characteres or less.");
        }
        if (!guardResult.succeeded) {
            return Result.fail<RobotType>(guardResult.message);
        } else {
            const robotType = new RobotType({
                description: robotTypeDTO.description,
                brand: robotTypeDTO.brand,
                model: robotTypeDTO.model,
                taskType: robotTypeDTO.taskType
            }, id);
            return Result.ok<RobotType>(robotType);
        }
    }
}