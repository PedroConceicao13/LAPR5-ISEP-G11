import { Injectable } from "@angular/core";
import PassageRoute from "../routes/passage-route";

@Injectable({
  providedIn: "root"
})
export class PassageService {
  private route: PassageRoute;

  constructor(route : PassageRoute) {
    this.route = route;
  }

  listPassages() {
    return this.route.listPassages();
  }

  listPassagesFromBuilding(buildingCodeA: string, buildingCodeB: string) {
    return this.route.listPassagesFromBuilding(buildingCodeA, buildingCodeB);
  }

  listFloorsOfBuildingWithPassages(buildingCode: string) {
    return this.route.listFloorsOfBuildingWithPassages(buildingCode);
  }

  createPassage(floorA: any, floorB: any) {
    const jsonMessage = JSON.stringify({
      floorAId: floorA.domain_id,
      floorBId: floorB.domain_id
    });

    return this.route.createPassage(jsonMessage);
  }

  editPassage(passageId: string, floorA: any, floorB: any) {
    const jsonMessage = JSON.stringify({
      floorAId: floorA.domain_id,
      floorBId: floorB.domain_id
    });

    return this.route.editPassage(passageId, jsonMessage);
  }
}
