import { Result } from "../../core/logic/Result";

export default interface ITaskRequisitionService {
  getAllTaskRequisitions(): Promise<Result<any[]>>;
}
