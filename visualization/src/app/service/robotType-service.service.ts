import { Injectable } from "@angular/core";
import RobotTypeRoute from "../routes/robotType-route";

@Injectable({
  providedIn: "root"
})
export class RobotTypeService {
  private route: RobotTypeRoute;

  constructor() {
    this.route = new RobotTypeRoute();
  }

  createRobotType(code: string, brand: string, model: string, taskType: string[]) {
    const jsonMessage = JSON.stringify({
      code: code,
      brand: brand,
      model: model,
      taskType: taskType
    });

    return this.route.createRobotType(jsonMessage);
  }

  listRobotTypes() {
    return this.route.listRobotTypes();
  }
}
