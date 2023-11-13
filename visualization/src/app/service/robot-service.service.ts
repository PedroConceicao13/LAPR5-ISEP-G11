import { Injectable } from "@angular/core";

@Injectable({
  providedIn: "root"
})
export class RobotService {

  constructor() {
  }

  createRobot(nickname: string, serialNumber: string, code: string, description: string, robotTypeId: string) {

    return new Promise((resolve, reject) => {

      const jsonMessage = JSON.stringify({
        nickname: nickname,
        serialNumber: serialNumber,
        code: code,
        description: description,
        robotTypeId: robotTypeId
      });

      const httpRequest = new XMLHttpRequest();

      httpRequest.open("POST", "http://localhost:4000/api/robots", true);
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

  listRobots() {

    return new Promise((resolve, reject) => {

      const httpRequest = new XMLHttpRequest();

      httpRequest.open("GET", "http://localhost:4000/api/robots", true);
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
