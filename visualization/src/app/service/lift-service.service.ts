import { Injectable } from "@angular/core";
import LiftRoute from "../routes/lift-route";


@Injectable({
  providedIn: "root"
})
export class LiftService {
  private route: LiftRoute;

  constructor(route: LiftRoute) {
    this.route = route;
  }

  createLift(buildingCode: string | null, floorIds: string[], brand: string, model: string, serialNumber: string, description: string | null) {
    const jsonMessage = JSON.stringify({
      buildingCode: buildingCode,
      floorIds: floorIds,
      ...(brand !== "" && { brand }),
      ...(model !== "" && { model }),
      ...(serialNumber !== "" && { serialNumber }),
      ...(description !== "" && { description })
    });

    return this.route.createLift(jsonMessage);
  }

  listLifts() {
    return this.route.listLifts();
  }

  editLift(domainID: string, floorIds: string[], brand: string, model: string, serialNumber: string, description: string | null) {
    const jsonMessage = JSON.stringify({
      floorIds: floorIds,
      ...(brand !== "" && { brand }),
      ...(model !== "" && { model }),
      ...(serialNumber !== "" && { serialNumber }),
      ...(description !== "" && { description })
    });

    return this.route.editLift(domainID, jsonMessage);
  }
}
