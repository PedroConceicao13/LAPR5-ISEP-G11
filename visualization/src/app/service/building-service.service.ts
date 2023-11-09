import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class BuildingService {

  constructor() {
  }

  createBuilding(buildingCode: string, name: string, maxLength: number, maxWidth: number, description: string){

    return new Promise((resolve, reject) => {

      const jsonMessage = JSON.stringify({
        buildingCode: buildingCode,
        name: name,
        maxLength: maxLength,
        maxWidth: maxWidth,
        description: description
      });

      const httpRequest = new XMLHttpRequest();

      httpRequest.open('POST', 'http://localhost:4000/api/buildings', true);
      httpRequest.setRequestHeader('Content-Type', 'application/json');

      httpRequest.onload = () => {
        if (httpRequest.status === 201) {
          resolve(JSON.parse(httpRequest.response));
        } else {
          reject(httpRequest.status);
        }
      };
      httpRequest.send(jsonMessage);
    });
  }

}
