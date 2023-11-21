import { Injectable } from "@angular/core";

@Injectable({
  providedIn: "root"
})
export class RobotService {

  constructor() {
  }

  createRobot(nickname: string, serialNumber: string, code: string, description: string, robotTypeCode: string | null) {

    return new Promise((resolve, reject) => {

      const jsonMessage = JSON.stringify({
        nickname: nickname,
        serialNumber: serialNumber,
        code: code,
        description: description,
        robotTypeCode: robotTypeCode
      });

      console.log(jsonMessage);

      const httpRequest = new XMLHttpRequest();

      httpRequest.open("POST", "https://10.9.10.11:4000/api/robots", true);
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

      httpRequest.open("GET", "https://10.9.10.11:4000/api/robots", true);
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

  disableRobot(code: string){

    const httpRequest = new XMLHttpRequest();

    httpRequest.open("PATCH", "https://10.9.10.11:4000/api/robots/" + code, true);
    httpRequest.setRequestHeader("Content-Type", "application/json");

    console.log(code);

    httpRequest.onload = () => {
      if (httpRequest.status === 200) {
        return httpRequest.status;
      } else {
        return httpRequest.status;
      }
    };
    httpRequest.send();
  }
}
