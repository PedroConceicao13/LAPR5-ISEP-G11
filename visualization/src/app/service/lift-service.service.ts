import { Injectable } from "@angular/core";


@Injectable({
  providedIn: "root"
})
export class LiftService {

  constructor() {
  }

    createLift(buildingCode: string | null, floorIds: string[], brand: string, model: string, serialNumber: string, description: string | null) {

    return new Promise((resolve, reject) => {

      const jsonMessage = JSON.stringify({
        buildingCode: buildingCode,
        floorIds: floorIds,
        ...(brand !== "" && { brand }),
        ...(model !== "" && { model }),
        ...(serialNumber !== "" && { serialNumber }),
        ...(description !== "" && { description })
      });
      console.log(buildingCode);
      console.log(jsonMessage);

      const httpRequest = new XMLHttpRequest();

      httpRequest.open("POST", "http://localhost:4000/api/lifts", true);
      httpRequest.setRequestHeader("Content-Type", "application/json");

      httpRequest.onload = () => {
        if (httpRequest.status === 201) {
          resolve(httpRequest.status);
        } else {
          reject(httpRequest.status);
        }
      };
      httpRequest.send(jsonMessage);
    });
  }

  listLiftFloors(domainID: string | null) {

    return new Promise((resolve, reject) => {

      const httpRequest = new XMLHttpRequest();

      httpRequest.open("GET", `http://localhost:4000/api/lifts/${domainID}`, true);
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
  listLifts() {

    return new Promise((resolve, reject) => {

      const httpRequest = new XMLHttpRequest();

      httpRequest.open("GET", "http://localhost:4000/api/lifts", true);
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

  editLift(domainID: string | null, floorIds: string[], brand: string, model: string, serialNumber: string, description: string | null) {

    return new Promise((resolve, reject) => {

      const jsonMessage = JSON.stringify({
        floorIds: floorIds,
        ...(brand !== "" && { brand }),
        ...(model !== "" && { model }),
        ...(serialNumber !== "" && { serialNumber }),
        ...(description !== "" && { description })
      });

      const httpRequest = new XMLHttpRequest();

      httpRequest.open("PATCH", `http://localhost:4000/api/lifts/${domainID}`, true);
      httpRequest.setRequestHeader("Content-Type", "application/json");


      httpRequest.onload = () => {
        console.log(httpRequest.responseText);
        if (httpRequest.status === 200) {
          resolve(httpRequest.status);
        } else {
          reject(httpRequest.status);
        }
      };
      httpRequest.send(jsonMessage);
    });

  }

}
