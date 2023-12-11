import { Injectable } from "@angular/core";
import MapRoute from "../routes/map-route";

@Injectable({
  providedIn: "root"
})
export class LoaderService {
  private route: MapRoute;

  constructor() {
    this.route = new MapRoute();
  }

  load(floorId: string, file: File) {
    const formData = new FormData();
    //@ts-ignore
    formData.append('floorId', floorId); // Append floorCode

    if (file) {
      formData.append('file', file); // Append file
    }

    return this.route.load(formData.toString())
  }

  view (floorId: string) {
    return this.route.view(floorId);
  }
}
