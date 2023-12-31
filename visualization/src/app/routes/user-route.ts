import { HttpMethod } from "./core/http_methods";
import { HttpRequestFactory } from "./core/http_request_factory";
import {Injectable} from "@angular/core";

@Injectable({
  providedIn: "root"
})
export default class UserRoute {
  constructor() {
  }

  registerUserData(data: string) {
    const requestFactory = new HttpRequestFactory(HttpMethod.POST, "/auth/register");
    return requestFactory.sendRequest(data);
  }

  registerUserAuth(email: string, password: string) {
    const auth0Body = {
      client_id: 'ByXDMPJRnf34rpvPJe8KTD9cVlVlgxne',
      email: email,
      password: password,
      connection: 'Username-Password-Authentication',
    };

    const httpRequest = new XMLHttpRequest();
    httpRequest.open(HttpMethod.POST, "https://dev-5ftvd0oxhbm7r5lu.us.auth0.com/dbconnections/signup", true);
    httpRequest.setRequestHeader("Content-Type", "application/json");

    return new Promise((resolve, reject) => {
      httpRequest.onload = () => {
        if (((httpRequest.status / 100) | 0) === 2) {
          resolve(JSON.parse(httpRequest.response));
        } else {
          reject(httpRequest.response);
        }
      };

      httpRequest.send(JSON.stringify(auth0Body));
    });
  }

  getRoles() {
    const requestFactory = new HttpRequestFactory(HttpMethod.GET, "/auth/roles");
    return requestFactory.sendRequest("");
  }

  signup(data: string) {
    const requestFactory = new HttpRequestFactory(HttpMethod.POST, "/auth/signup");
    return requestFactory.sendRequest(data);
  }

  profile() {
    const requestFactory = new HttpRequestFactory(HttpMethod.GET, "/profile");
    return requestFactory.sendRequest("");
  }

  deleteAccount() {
    const requestFactory = new HttpRequestFactory(HttpMethod.DELETE, "/profile");
    return requestFactory.sendRequest("");
  }

  edit(data: string) {
    const requestFactory = new HttpRequestFactory(HttpMethod.PATCH, "/profile");
    return requestFactory.sendRequest(data);
  }

  getSignupRequests() {
    const requestFactory = new HttpRequestFactory(HttpMethod.GET, "/auth/signup-requests");
    return requestFactory.sendRequest("");
  }

  evaluateRequest(data: string) {
    const requestFactory = new HttpRequestFactory(HttpMethod.POST, "/auth/signup-requests");
    return requestFactory.sendRequest(data);
  }
}
