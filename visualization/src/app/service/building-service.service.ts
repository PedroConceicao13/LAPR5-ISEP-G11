import { Injectable } from "@angular/core";
import BuildingRoute from "../routes/building-route";

@Injectable({
  providedIn: "root"
})
export class BuildingService {
  private route: BuildingRoute;

  constructor(route : BuildingRoute) {
    this.route = route;
  }

  createBuilding(buildingCode: string, name: string, maxLength: number, maxWidth: number, description: string) {
    const jsonMessage = JSON.stringify({
      buildingCode: buildingCode,
      ...(name !== "" && { name }),
      maxLength: maxLength,
      maxWidth: maxWidth,
      ...(description !== "" && { description })
    });

    return this.route.createBuilding(jsonMessage);
  }

  listBuildings() {
    return this.route.listBuildings();
  }

  editBuilding(buildingCode: string, name: string, maxLength: number, maxWidth: number, description: string | null) {
    const jsonMessage = JSON.stringify({
      ...(name !== "" && { name }),
      maxLength: maxLength,
      maxWidth: maxWidth,
      ...(description !== "" && { description })
    });

    return this.route.editBuilding(buildingCode, jsonMessage);
  }

  listBuildingsWithMaxAndMinFloors(min: number, max: number) {
    return this.route.listBuildingsWithMaxAndMinFloors(min, max);
  }
}
