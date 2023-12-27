import {HttpRequestFactory} from "./core/http_request_factory";
import { HttpMethod } from "./core/http_methods";
import {Injectable} from "@angular/core";

@Injectable({
  providedIn: "root"
})
export default class TaskRequisitionPickUpDeliveryRoute {
  createTaskRequisition(data: string) {
    const requestFactory = new HttpRequestFactory(HttpMethod.POST, "/taskRequisitions");
    return requestFactory.sendRequest(data);
  }

  createSurveillanceTaskRequisition(data: string) {
    console.log("THIS IS THE DATA FOR SURVEILLANCE ON THE ROUTE: " + data);
    const requestFactory = new HttpRequestFactory(HttpMethod.POST, "/taskRequisitions");
    return requestFactory.sendRequest(data);
  }

  createPickUpDeliveryTaskRequisition(data: string){
    console.log("THIS IS THE DATA FOR PICKUP ON THE ROUTE: " + data);
    const requestFactory = new HttpRequestFactory(HttpMethod.POST, "/taskRequisitions");
    return requestFactory.sendRequest(data);
  }

  listTaskRequisitions() {
    const requestFactory = new HttpRequestFactory(HttpMethod.GET, "/taskRequisitions");
    return requestFactory.sendRequest("");
  }

  approveTask(taskRequisitionId: string) {
    const requestFactory = new HttpRequestFactory(HttpMethod.POST, "/taskRequisitions/" + taskRequisitionId);
    return requestFactory.sendRequest("");
  }

  declineTask(taskRequisitionId: string) {
    const requestFactory = new HttpRequestFactory(HttpMethod.PATCH, "/taskRequisitions/" + taskRequisitionId);
    return requestFactory.sendRequest("");
  }
}
