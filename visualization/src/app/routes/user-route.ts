import { HttpMethod } from "./core/http_methods";
import { HttpRequestFactory } from "./core/http_request_factory";

export default class UserRoute {
  constructor() {
  }

  registerUser(data: string) {
    const requestFactory = new HttpRequestFactory(HttpMethod.POST, "/auth/register");
    return requestFactory.sendRequest(data);
  }

  getRoles() {
    const requestFactory = new HttpRequestFactory(HttpMethod.GET, "/auth/roles");
    return requestFactory.sendRequest("");
  }

  signup(data: string) {
    const requestFactory = new HttpRequestFactory(HttpMethod.POST, "/auth/signup");
    return requestFactory.sendRequest(data);
  }

  login(data: string) {
    const requestFactory = new HttpRequestFactory(HttpMethod.POST, "/auth/login");
    return requestFactory.sendRequest(data);
  }
}
