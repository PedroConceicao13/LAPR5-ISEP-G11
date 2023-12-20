import { HttpRequestFactory } from "./core/http_request_factory";
import { HttpMethod } from "./core/http_methods";

export default class TaskRequisitionRoute {

  listTaskRequisitions() {
    const requestFactory = new HttpRequestFactory(HttpMethod.GET, "/taskRequisitions");
    return requestFactory.sendRequest("");
  }
}
