import { Injectable } from "@angular/core";
import MapRoute from "../routes/map-route";
import {floor} from "three/examples/jsm/nodes/shadernode/ShaderNodeBaseElements";

@Injectable({
  providedIn: "root"
})
export class LoaderService {
  private route: MapRoute;

  constructor() {
    this.route = new MapRoute();
  }

  /*load(floorId: string, file: File) {
    const formData = new FormData();
    //@ts-ignore
    formData.append('floorId', floorId); // Append floorCode

    if (file) {
      formData.append('file', file); // Append file
    }

    return this.route.load(formData.toString())
  }*/

  load(floorId: string | null, file: File) {
    return new Promise((resolve, reject) => {
      const formData = new FormData();
      //@ts-ignore
      formData.append('floorId', floorId); // Append floorCode

      console.log(floorId);

      if (file) {
        formData.append('file', file); // Append file
      }

      console.log(file);

      const httprequest = new XMLHttpRequest();
      httprequest.open('POST', 'http://localhost:4000/api/floorMap', true);

      httprequest.onload = function () {
        if (httprequest.status === 201) {
          console.log('Success: File uploaded');
          resolve(true);
        } else {
          console.log('Error: File upload failed');
          reject(false);
        }
      };

      httprequest.onerror = function () {
        console.error('Error: There was a problem with the request');
        reject(false);
      };

      httprequest.send(formData); // Send the form data (including the file)
    });
  }

  view (floorId: string) {
    return this.route.view(floorId);
  }
}
