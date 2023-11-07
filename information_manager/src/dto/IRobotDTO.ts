import { RobotStatus } from "../domain/RobotStatus";
import { RobotType } from "../domain/robotType";

export default interface IRobotDTO {
  nickname: string;
  serialNumber: string;
  code: string;
  description: string;
  status: RobotStatus;
  robotTypeId: string;
}
