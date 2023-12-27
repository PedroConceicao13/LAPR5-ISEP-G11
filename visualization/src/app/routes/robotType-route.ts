import { HttpRequestFactory } from "./core/http_request_factory";
import { HttpMethod } from "./core/http_methods";
import {Injectable} from "@angular/core";

@Injectable({
  providedIn: "root"
})
export default class RobotTypeRoute {
  constructor() {
  }

  createRobotType(data: string) {
    const requestFactory = new HttpRequestFactory(HttpMethod.POST, "/robotTypes");
    return requestFactory.sendRequest(data);
  }

  listRobotTypes() {
    const requestFactory = new HttpRequestFactory(HttpMethod.GET, "/robotTypes");
    return requestFactory.sendRequest("");
  }
}
