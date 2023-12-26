import { Injectable } from "@angular/core";
import RobotRoute from "../routes/robot-route";

@Injectable({
  providedIn: "root"
})
export class RobotService {
  private route: RobotRoute;

  constructor(route: RobotRoute) {
    this.route = route;
  }

  createRobot(nickname: string, serialNumber: string, code: string, description: string, robotTypeCode: string | null) {
    const jsonMessage = JSON.stringify({
      nickname: nickname,
      serialNumber: serialNumber,
      code: code,
      description: description,
      robotTypeCode: robotTypeCode
    });

    return this.route.createRobot(jsonMessage);
  }

  listRobots() {
    return this.route.listRobots();
  }

  disableRobot(code: string){
    return this.route.disableRobot(code);
  }
}
