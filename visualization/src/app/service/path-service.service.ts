import { Injectable } from "@angular/core";
import PathRoute from "../routes/path-route";

@Injectable({
  providedIn: "root"
})
export class PathsService {
  private route: PathRoute;

  constructor(route: PathRoute) {
    this.route = route;
  }

  getPaths(roomNumberA: string, roomNumberB: string) {
    return this.route.getPaths(roomNumberA, roomNumberB);
  }
}
