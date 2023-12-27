import { HttpRequestFactory } from "./core/http_request_factory";
import { HttpMethod } from "./core/http_methods";
import {Injectable} from "@angular/core";

@Injectable({
  providedIn: "root"
})
export default class MapRoute {
  constructor() {
  }

  load(data: string) {
    const requestFactory = new HttpRequestFactory(HttpMethod.POST, "/floorMap");
    return requestFactory.sendRequest(data);
  }

  view(floorId: string) {
    const requestFactory = new HttpRequestFactory(HttpMethod.GET, `/floorMap/${floorId}`);
    return requestFactory.sendRequest("");
  }
}
