import { TaskType } from "../domain/robot_type/taskType";

export interface IRobotTypePersistence {
    domainId: string;
    description: string;
    brand: string;
    model: string;
    taskType: TaskType[];
}
