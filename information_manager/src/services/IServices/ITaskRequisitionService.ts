import { Result } from "../../core/logic/Result";
import ISurveillanceTaskRequisitionDTO from "../../dto/ITaskRequisitionDTO";

export default interface ITaskRequisitionService {
  getAllTaskRequisitions(): Promise<Result<any[]>>;
  createTaskRequisition(surveillanceTaskRequisitionDTO: ISurveillanceTaskRequisitionDTO): Promise<Result<ISurveillanceTaskRequisitionDTO>>;
  approveTaskRequisition(taskRequisitionId: string): Promise<Result<any>>;
  refuseTaskRequisition(taskRequisitionId: string): Promise<Result<any>>;
}
