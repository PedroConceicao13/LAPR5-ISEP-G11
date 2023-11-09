import { RobotType } from "../domain/robot_type/robotType";
import IRobotTypeDTO from "../dto/IRobotTypeDTO";
import { Mapper } from "../core/infra/Mapper";
import { UniqueEntityID } from "../core/domain/UniqueEntityID";

export class RobotTypeMap extends Mapper<RobotType> {
    public static toDTO(robotType: RobotType): IRobotTypeDTO {
        return {
            code: robotType.code,
            brand: robotType.brand,
            model: robotType.model,
            taskType: robotType.taskType
        } as IRobotTypeDTO;
    }

    public static toDomain(robotType: any): RobotType {
        const robotTypeOrError = RobotType.create(robotType, new UniqueEntityID(robotType.domainId));

        robotTypeOrError.isFailure ? console.log(robotTypeOrError.error) : '';

        return robotTypeOrError.isSuccess ? robotTypeOrError.getValue() : null;
    }

    public static toPersistence(robotType: RobotType): any {
        return {
            domainId: robotType.id.toString(),
            description: robotType.code,
            brand: robotType.brand,
            model: robotType.model,
            taskType: robotType.taskType
        }
    }

}
