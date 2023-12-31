import { Result } from "../../core/logic/Result";

export default interface ITaskService {
  getAllTasks(): Promise<Result<any[]>>;
  getOrderedTasksAllOptions(): Promise<any>;
  getOrderedTasksGenetic(): Promise<any>;
  startTasks(): Promise<any>;
}
