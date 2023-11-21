import { Injectable } from "@angular/core";

@Injectable({
  providedIn: "root"
})
export class FloorService {

  constructor() {
  }

  createFloor(floorNumber: number, length: number, width: number, buildingCode: string | null, description: string) {

    return new Promise((resolve, reject) => {

      const jsonMessage = JSON.stringify({
        floorNumber: floorNumber,
        length: length,
        width: width,
        buildingCode: buildingCode,
        ...(description !== "" && { description })
      });

      const httpRequest = new XMLHttpRequest();

      httpRequest.open("POST", "https://10.9.10.11:4000/api/floors", true);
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

  listFloors() {

      return new Promise((resolve, reject) => {

        const httpRequest = new XMLHttpRequest();

        httpRequest.open("GET", "https://10.9.10.11:4000/api/floors", true);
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

  editFloor(domainID: string | null,floorNumber: number, length: number, width: number, description: string|null) {

      return new Promise((resolve, reject) => {

        const jsonMessage = JSON.stringify({
          ...(floorNumber !== 0 && { floorNumber }),
          ...(length !== 0 && { length }),
          ...(width !== 0 && { width }),
          ...(description !== "" && { description })
        });


        const httpRequest = new XMLHttpRequest();

        httpRequest.open("PATCH", "https://10.9.10.11:4000/api/floors/" + domainID,  true);
        httpRequest.setRequestHeader("Content-Type", "application/json");

        httpRequest.onload = () => {
          if (httpRequest.status === 200) {
            resolve(httpRequest.status);
          } else {
            reject(httpRequest.status);
          }
        };
        httpRequest.send(jsonMessage);
      });
  }

  listFloorsOfABuilding(buildingCode: string | null) {

        return new Promise((resolve, reject) => {

          const httpRequest = new XMLHttpRequest();

          httpRequest.open("GET", "https://10.9.10.11:4000/api/floors/" + buildingCode, true);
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

}
