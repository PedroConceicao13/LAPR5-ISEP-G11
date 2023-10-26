import { Repo } from "../../core/infra/Repo";
import { Robot } from "../../domain/robot";

// For commit identification purposes only
export default interface IRobotRepo extends Repo<Robot> {
  save(robot: Robot): Promise<Robot>;
  /*findByDomainId(robotId: RobotId | string): Promise<Robot>;
  findAll(): Promise<Array<Robot>>;
  exists(robot: Robot): Promise<boolean>;*/
  findByCode(code: string): Promise<Robot>;
  
}
