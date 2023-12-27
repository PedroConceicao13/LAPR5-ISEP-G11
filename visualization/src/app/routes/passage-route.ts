import {HttpRequestFactory} from "./core/http_request_factory";
import {HttpMethod} from "./core/http_methods";
import {Injectable} from "@angular/core";

@Injectable({
  providedIn: "root"
})
export default class PassageRoute {
  constructor() {
  }

  listPassages() {
    const requestFactory = new HttpRequestFactory(HttpMethod.GET, "/passages");
    return requestFactory.sendRequest("");
  }

  listPassagesFromBuilding(buildingCodeA: string, buildingCodeB: string) {
    const requestFactory = new HttpRequestFactory(HttpMethod.GET, `/passages/${buildingCodeA}/${buildingCodeB}`);
    return requestFactory.sendRequest("");
  }

  listFloorsOfBuildingWithPassages(buildingCode: string) {
    const requestFactory = new HttpRequestFactory(HttpMethod.GET, `/passages/${buildingCode}`);
    return requestFactory.sendRequest("");
  }

  createPassage(data: string) {
    const requestFactory = new HttpRequestFactory(HttpMethod.POST, "/passages");
    return requestFactory.sendRequest(data);
  }

  editPassage(passageId: string, data: string) {
    const requestFactory = new HttpRequestFactory(HttpMethod.PATCH, `/passages/${passageId}`);
    return requestFactory.sendRequest(data);
  }
}
