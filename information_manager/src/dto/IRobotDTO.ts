import { RobotStatus } from "../domain/robot/RobotStatus";

export default interface IRobotDTO {
  nickname: string;
  serialNumber: string;
  code: string;
  description: string;
  status: RobotStatus;
  robotTypeCode: string;
}
