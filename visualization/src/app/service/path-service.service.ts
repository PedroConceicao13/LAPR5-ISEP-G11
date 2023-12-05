import { Injectable } from "@angular/core";

@Injectable({
  providedIn: "root"
})

export class PathsService {

  constructor() {
  }

  getPaths(roomNumberA: string | null, roomNumberB: string | null) {
    return new Promise((resolve, reject) => {

      const httpRequest = new XMLHttpRequest();

      httpRequest.open("GET", "http://localhost:4000/api/floorMap/" + roomNumberA + "/" + roomNumberB, true);
      httpRequest.setRequestHeader("Content-Type", "application/json");

      httpRequest.onload = () => {
        if (httpRequest.status === 200) {
          resolve((httpRequest.response));
        } else {
          reject(httpRequest.status);
        }
      };
      httpRequest.send();

    });
  }

}
