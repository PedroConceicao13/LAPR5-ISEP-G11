import { Injectable } from "@angular/core";
import RoomRoute from "../routes/room-route";

@Injectable({
  providedIn: "root"
})
export class RoomService {
  private route: RoomRoute;

  constructor() {
    this.route = new RoomRoute();
  }

  createRoom(roomNumber: string, floorId: string | null, roomCategory: string, length: number, width: number, description: string) {
    const jsonMessage = JSON.stringify({
      roomNumber: roomNumber,
      floorId: floorId,
      roomCategory: roomCategory,
      length: length,
      width: width,
      ...(description !== "" && { description })
    });

    return this.route.createRoom(jsonMessage);
  }

  listRooms() {
    return this.route.listRooms();
  }
}
