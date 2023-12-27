import { HttpMethod } from "./core/http_methods";
import { HttpRequestFactory } from "./core/http_request_factory";
import {Injectable} from "@angular/core";

@Injectable({
  providedIn: "root"
})
export default class FloorRoute {
  constructor() {
  }

  createFloor(data: string) {
    const requestFactory = new HttpRequestFactory(HttpMethod.POST, "/floors");
    return requestFactory.sendRequest(data);
  }

  listFloors() {
    const requestFactory = new HttpRequestFactory(HttpMethod.GET, "/floors");
    return requestFactory.sendRequest("");
  }

  editFloor(domainID: string, data: string) {
    if (domainID === "") {
      throw new Error("No Floor selected!");
    }

    const requestFactory = new HttpRequestFactory(HttpMethod.PATCH, `/floors/${domainID}`);
    return requestFactory.sendRequest(data);
  }

  listFloorsOfABuilding(buildingCode: string) {
    const requestFactory = new HttpRequestFactory(HttpMethod.GET, `/floors/${buildingCode}`);
    return requestFactory.sendRequest("");
  }
}
