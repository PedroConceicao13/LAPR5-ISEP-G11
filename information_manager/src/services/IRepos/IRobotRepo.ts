import { Repo } from "../../core/infra/Repo";
import { Robot } from "../../domain/robot/robot";

// For commit identification purposes only
export default interface IRobotRepo extends Repo<Robot> {
  save(robot: Robot): Promise<Robot>;
  findAll(): Promise<Array<Robot>>;
  findByCode(code: string): Promise<Robot>;
}
