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

      httpRequest.open("GET", "https://10.9.10.11:4000/api/passages", true);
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

      httpRequest.open("GET", `https://10.9.10.11:4000/api/passages/${buildingCodeA}/${buildingCodeB}`, true);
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

    listFloorsOfBuildingWithPassages(buildingCode: string | null) {
        return new Promise((resolve, reject) => {
        const httpRequest = new XMLHttpRequest();

        httpRequest.open("GET", `https://localhost:4000/api/passages/${buildingCode}`, true);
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

      httpRequest.open("POST", "https://10.9.10.11:4000/api/passages", true);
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

  editPassage(passageId: string | null, floorA: any, floorB: any) {
    return new Promise((resolve, reject) => {
      const httpRequest = new XMLHttpRequest();

      httpRequest.open("PATCH", `https://10.9.10.11:4000/api/passages/${passageId}`, true);
      httpRequest.setRequestHeader("Content-Type", "application/json");

      httpRequest.onload = () => {
        if (httpRequest.status === 200) {
          resolve(httpRequest.response);
        } else {
          reject(httpRequest.response);
        }
      }

      if (floorA != '' && floorB != '') {
        httpRequest.send(JSON.stringify({
          floorAId: floorA,
          floorBId: floorB
        }));
      } else if (floorA != '') {
        httpRequest.send(JSON.stringify({
          floorAId: floorA
        }));
      } else if (floorB != '') {
        httpRequest.send(JSON.stringify({
          floorBId: floorB
        }));
      }
    });
  }
}
