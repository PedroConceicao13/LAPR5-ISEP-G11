import { TaskType } from "../domain/taskType";

export interface IRobotTypePersistence {
    domainId: string;
    description: string;
    brand: string;
    model: string;
    taskType: TaskType[];
}