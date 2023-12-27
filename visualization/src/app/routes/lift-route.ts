import { HttpRequestFactory } from "./core/http_request_factory";
import { HttpMethod } from "./core/http_methods";
import {Injectable} from "@angular/core";

@Injectable({
  providedIn: "root"
})
export default class LiftRoute {
  constructor() {
  }

  createLift(data: string) {
    const reqFactory = new HttpRequestFactory(HttpMethod.POST, "/lifts");
    return reqFactory.sendRequest(data);
  }

  listLifts() {
    const reqFactory = new HttpRequestFactory(HttpMethod.GET, "/lifts");
    return reqFactory.sendRequest("");
  }

  editLift(domainId: string, data: string) {
    const reqFactory = new HttpRequestFactory(HttpMethod.PATCH, `/lifts/${domainId}`);
    return reqFactory.sendRequest(data);
  }
}
