import { Injectable } from "@angular/core";

@Injectable({
  providedIn: "root"
})
export class BuildingService {

  constructor() {
  }

  createBuilding(buildingCode: string, name: string, maxLength: number, maxWidth: number, description: string) {

    return new Promise((resolve, reject) => {

      const jsonMessage = JSON.stringify({
        buildingCode: buildingCode,
        ...(name !== "" && { name }),
        maxLength: maxLength,
        maxWidth: maxWidth,
        ...(description !== "" && { description })
      });

      const httpRequest = new XMLHttpRequest();

      httpRequest.open("POST", "http://localhost:4000/api/buildings", true);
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

  listBuildings() {

    return new Promise((resolve, reject) => {

      const httpRequest = new XMLHttpRequest();

      httpRequest.open("GET", "http://localhost:4000/api/buildings", true);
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

  editBuilding(buildingCode: string | null, name: string, maxLength: number, maxWidth: number, description: string | null) {

    return new Promise((resolve, reject) => {

      const jsonMessage = JSON.stringify({
        ...(name !== "" && { name }),
        maxLength: maxLength,
        maxWidth: maxWidth,
        ...(description !== "" && { description })
      });

      console.log(buildingCode);

      const httpRequest = new XMLHttpRequest();

      httpRequest.open("PATCH", "http://localhost:4000/api/buildings/" + buildingCode, true);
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

  listBuildingsWithMaxAndMinFloors(min: number, max: number) {

      return new Promise((resolve, reject) => {

        const httpRequest = new XMLHttpRequest();

        httpRequest.open("GET", "http://localhost:4000/api/buildings/" + min + "/" + max, true);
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
