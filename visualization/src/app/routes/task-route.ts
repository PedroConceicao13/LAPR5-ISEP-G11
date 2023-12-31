import {HttpRequestFactory} from "./core/http_request_factory";
import { HttpMethod } from "./core/http_methods";
import {Injectable} from "@angular/core";

@Injectable({
  providedIn: "root"
})

export default class TaskRoute{

  listTasks(){
    const requestFactory = new HttpRequestFactory(HttpMethod.GET, "/tasks");
    return requestFactory.sendRequest("");
  }

  getOrderedTasksAllOptions(){
    const requestFactory = new HttpRequestFactory(HttpMethod.GET, "/tasks/order");
    return requestFactory.sendRequest("");
  }

  getOrderedTasksGenetic(){
    const requestFactory = new HttpRequestFactory(HttpMethod.GET, "/tasks/order/genetic");
    return requestFactory.sendRequest("");
  }
}
