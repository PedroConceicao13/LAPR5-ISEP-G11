import { TaskType } from "../domain/taskType";

export default interface IRobotTypeDTO {
    domainId: string;
    description: string;
    brand: string;
    model: string;
    taskType: TaskType[];
}