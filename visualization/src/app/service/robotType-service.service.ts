import { Injectable } from "@angular/core";

@Injectable({
  providedIn: "root"
})
export class RobotTypeService {

  constructor() {
  }

  createRobotType(code: string, brand: string, model: string, taskType: string[]) {

      return new Promise((resolve, reject) => {

        const jsonMessage = JSON.stringify({
          code: code,
          brand: brand,
          model: model,
          taskType: taskType
        });

        console.log(jsonMessage);

        const httpRequest = new XMLHttpRequest();

        httpRequest.open("POST", "http://localhost:4000/api/robotTypes", true);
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

  listRobotTypes() {

      return new Promise((resolve, reject) => {

        const httpRequest = new XMLHttpRequest();

        httpRequest.open("GET", "http://localhost:4000/api/robotTypes", true);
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
