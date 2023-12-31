import { Injectable } from "@angular/core";
import TaskRoute from "../routes/task-route";

@Injectable({
  providedIn: "root"
})

export class TaskService {
  route: TaskRoute;

  constructor(route: TaskRoute) {
    this.route = route;
  }

  listTasks() {
    return this.route.listTasks();
  }

  getOrderedTasksAllOptions() {
    return this.route.getOrderedTasksAllOptions();
  }

  getOrderedTasksGenetic() {
    return this.route.getOrderedTasksGenetic();
  }

}
