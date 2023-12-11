import { HttpMethod } from "./http_methods";

export class HttpRequestFactory {
  private static SERVER_URL = "http://localhost:4000/api";
  private readonly httpRequest: XMLHttpRequest;

  constructor(method: HttpMethod, path: string) {
    this.httpRequest = new XMLHttpRequest();

    // // ignoring self-signed certificate
    // this.httpRequest.withCredentials = true;

    this.httpRequest.open(method.toString(), HttpRequestFactory.SERVER_URL + path, true);
    this.httpRequest.setRequestHeader("Content-Type", "application/json");
  }

  sendRequest(data: string): Promise<any> {
    return new Promise((resolve, reject) => {
      this.httpRequest.onload = () => {
        if (this.httpRequest.status / 100 === 2) {
          resolve(JSON.parse(this.httpRequest.response));
        } else {
          reject(JSON.parse(this.httpRequest.response));
        }
      }

      if (data) this.httpRequest.send(data);
      else this.httpRequest.send();
    });
  }
}
