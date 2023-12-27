import { HttpRequestFactory } from "./core/http_request_factory";
import { HttpMethod } from "./core/http_methods";
import {Injectable} from "@angular/core";

@Injectable({
  providedIn: "root"
})
export default class RobotRoute {
  constructor() {
  }

  createRobot(data: string) {
    const requestFactory = new HttpRequestFactory(HttpMethod.POST, "/robots");
    return requestFactory.sendRequest(data);
  }

  listRobots() {
    const requestFactory = new HttpRequestFactory(HttpMethod.GET, "/robots");
    return requestFactory.sendRequest("");
  }

  disableRobot(code: string) {
    const requestFactory = new HttpRequestFactory(HttpMethod.PATCH, `/robots/${code}`);
    return requestFactory.sendRequest("");
  }
}
