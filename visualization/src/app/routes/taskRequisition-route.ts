import {HttpRequestFactory} from "./core/http_request_factory";
import { HttpMethod } from "./core/http_methods";

export default class TaskRequisitionPickUpDeliveryRoute {
  createTaskRequisition(data: string) {
    const requestFactory = new HttpRequestFactory(HttpMethod.POST, "/taskRequisitions");
    return requestFactory.sendRequest(data);
  }

  listTaskRequisitions() {
    const requestFactory = new HttpRequestFactory(HttpMethod.GET, "/taskRequisitions");
    return requestFactory.sendRequest("");
  }
}
