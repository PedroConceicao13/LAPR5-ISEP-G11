import { HttpRequestFactory } from "./core/http_request_factory";
import { HttpMethod } from "./core/http_methods";
import {Injectable} from "@angular/core";

@Injectable({
  providedIn: "root"
})
export default class BuildingRoute {
  constructor() {
  }

  createBuilding(data: string) {
    const requestFactory = new HttpRequestFactory(HttpMethod.POST, "/buildings");
    return requestFactory.sendRequest(data);
  }

  listBuildings() {
    const requestFactory = new HttpRequestFactory(HttpMethod.GET, "/buildings");
    return requestFactory.sendRequest("");
  }

  editBuilding(buildingCode: string, data: string) {
    if (buildingCode === "") {
      throw new Error("No Building selected!");
    }

    const requestFactory = new HttpRequestFactory(HttpMethod.PATCH, `/buildings/${buildingCode}`);
    return requestFactory.sendRequest(data);
  }

  listBuildingsWithMaxAndMinFloors(min: number, max: number) {
    const requestFactory = new HttpRequestFactory(HttpMethod.GET, `/buildings/${min}/${max}`);
    return requestFactory.sendRequest("");
  }
}
