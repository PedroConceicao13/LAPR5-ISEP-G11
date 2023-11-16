import { Injectable } from "@angular/core";

@Injectable({
  providedIn: "root"
})
export class PassageService {
  constructor() {
  }

  listPassages() {
    return new Promise((resolve, reject) => {
      const httpRequest = new XMLHttpRequest();

      httpRequest.open("GET", "http://localhost:4000/api/passages", true);
      httpRequest.setRequestHeader("Content-Type", "application/json");

      httpRequest.onload = () => {
        if (httpRequest.status === 200) {
          resolve(JSON.parse(httpRequest.response));
        } else {
          reject(httpRequest.status);
        }
      };
      httpRequest.send();
    });
  }

  listPassagesFromBuilding(buildingCodeA: string | null, buildingCodeB: string | null) {
    return new Promise((resolve, reject) => {
      const httpRequest = new XMLHttpRequest();

      httpRequest.open("GET", `http://localhost:4000/api/passages/${buildingCodeA}/${buildingCodeB}`, true);
      httpRequest.setRequestHeader("Content-Type", "application/json");

      httpRequest.onload = () => {
        if (httpRequest.status === 200) {
          resolve(JSON.parse(httpRequest.response));
        } else {
          reject(httpRequest.status);
        }
      };
      httpRequest.send();
    });
  }

  createPassage(floorA: any, floorB: any) {
    return new Promise((resolve, reject) => {
      const httpRequest = new XMLHttpRequest();

      httpRequest.open("POST", "http://localhost:4000/api/passages", true);
      httpRequest.setRequestHeader("Content-Type", "application/json");

      httpRequest.onload = () => {
        if (httpRequest.status === 201) {
          resolve(httpRequest.response);
        } else {
          reject(httpRequest.response);
        }
      };

      httpRequest.send(JSON.stringify({
        floorAId: floorA.domain_id,
        floorBId: floorB.domain_id,
      }));
    })
  }
}
