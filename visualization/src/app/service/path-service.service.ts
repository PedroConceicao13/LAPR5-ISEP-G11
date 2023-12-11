import { Injectable } from "@angular/core";
import PathRoute from "../routes/path-route";

@Injectable({
  providedIn: "root"
})
export class PathsService {
  private route: PathRoute;

  constructor() {
    this.route = new PathRoute();
  }

  getPaths(roomNumberA: string, roomNumberB: string) {
    return this.route.getPaths(roomNumberA, roomNumberB);
  }
}
