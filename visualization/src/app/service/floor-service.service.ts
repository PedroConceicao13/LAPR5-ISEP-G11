import { Injectable } from "@angular/core";
import FloorRoute from "../routes/floor-route";

@Injectable({
  providedIn: "root"
})
export class FloorService {
  private route: FloorRoute;

  constructor(route: FloorRoute) {
    this.route = route;
  }

  createFloor(floorNumber: number, length: number, width: number, buildingCode: string, description: string) {
    const jsonMessage = JSON.stringify({
      floorNumber: floorNumber,
      length: length,
      width: width,
      buildingCode: buildingCode,
      ...(description !== "" && { description })
    });

    return this.route.createFloor(jsonMessage);
  }

  listFloors() {
    return this.route.listFloors();
  }

  editFloor(domainID: string,floorNumber: number, length: number, width: number, description: string|null) {
    const jsonMessage = JSON.stringify({
      ...(floorNumber !== 0 && { floorNumber }),
      ...(length !== 0 && { length }),
      ...(width !== 0 && { width }),
      ...(description !== "" && { description })
    });

    return this.route.editFloor(domainID, jsonMessage);
  }

  listFloorsOfABuilding(buildingCode: string) {
    return this.route.listFloorsOfABuilding(buildingCode);
  }
}
