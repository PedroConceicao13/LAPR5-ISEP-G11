import { HttpRequestFactory } from "./core/http_request_factory";
import { HttpMethod } from "./core/http_methods";
import {Injectable} from "@angular/core";

@Injectable({
  providedIn: "root"
})
export default class RoomRoute {
  constructor() {
  }

  createRoom(data: string) {
    const requestFactory = new HttpRequestFactory(HttpMethod.GET, "/rooms");
    return requestFactory.sendRequest(data);
  }

  listRooms() {
    const requestFactory = new HttpRequestFactory(HttpMethod.GET, "/rooms");
    return requestFactory.sendRequest("");
  }
}
