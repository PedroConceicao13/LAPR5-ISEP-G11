import { HttpRequestFactory } from "./core/http_request_factory";
import { HttpMethod } from "./core/http_methods";

export default class PathRoute {
  constructor() {
  }

  getPaths(roomNumberA: string, roomNumberB: string) {
    const requestFactory = new HttpRequestFactory(HttpMethod.GET, `floorMap/${roomNumberA}/${roomNumberB}`);
    return requestFactory.sendRequest("");
  }
}
