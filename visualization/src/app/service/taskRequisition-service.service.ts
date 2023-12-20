import { Injectable } from "@angular/core";
import TaskRequisitionRoute from "../routes/taskRequisition-route";

@Injectable({
  providedIn: "root"
})
export class TaskRequisitionService {
  private route: TaskRequisitionRoute;

  constructor() {
    this.route = new TaskRequisitionRoute();
  }

  listTaskRequisitions() {
    return this.route.listTaskRequisitions();
  }

}
