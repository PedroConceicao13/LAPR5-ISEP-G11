import { Injectable } from "@angular/core";

@Injectable({
  providedIn: "root"
})
export class RoomService {

  constructor() {
  }

  createRoom(roomNumber: string, floorId: string | null, roomCategory: string, length: number, width: number, description: string) {

    return new Promise((resolve, reject) => {

      const jsonMessage = JSON.stringify({
        roomNumber: roomNumber,
        floorId: floorId,
        roomCategory: roomCategory,
        length: length,
        width: width,
        ...(description !== "" && { description })
      });

      console.log(jsonMessage);

      const httpRequest = new XMLHttpRequest();

      httpRequest.open("POST", "https://10.9.10.11:4000/api/rooms", true);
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

  listRooms() {

    return new Promise((resolve, reject) => {

      const httpRequest = new XMLHttpRequest();

      httpRequest.open("GET", "https://10.9.10.11:4000/api/rooms", true);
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
