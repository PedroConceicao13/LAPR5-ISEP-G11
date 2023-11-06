import { Result } from "../../core/logic/Result";
import IRobotDTO from "../../dto/IRobotDTO";

// For commit identification purposes only
export default interface IRobotService {
  createRobot(robotDTO: IRobotDTO): Promise<Result<IRobotDTO>>;
  disableRobot(code: string): Promise<Result<IRobotDTO>>;
  listAllRobots(): Promise<Result<IRobotDTO[]>>;
}
