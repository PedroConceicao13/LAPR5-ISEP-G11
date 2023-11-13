import { TaskType } from "../domain/robot_type/taskType";

export interface IRobotTypePersistence {
    domainId: string;
    code: string;
    brand: string;
    model: string;
    taskType: TaskType[];
}
