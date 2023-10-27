import { TaskType } from "../domain/taskType";

export default interface IRobotTypeDTO {
    description: string;
    brand: string;
    model: string;
    taskType: TaskType[];
}
