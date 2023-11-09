import { TaskType } from "../domain/robot_type/taskType";

export default interface IRobotTypeDTO {
    code: string;
    brand: string;
    model: string;
    taskType: TaskType[];
}
