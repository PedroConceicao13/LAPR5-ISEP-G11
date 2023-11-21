import { Injectable } from "@angular/core";

@Injectable({
  providedIn: "root"
})

export class LoaderService {

  constructor() {

  }

  load(floorId: string | null, file: File) {
    return new Promise((resolve, reject) => {
      const formData = new FormData();
      //@ts-ignore
      formData.append('floorId', floorId); // Append floorCode

      if (file) {
        formData.append('file', file); // Append file
      }

      const httprequest = new XMLHttpRequest();
      httprequest.open('POST', 'https://localhost:4000/api/floorMap', true);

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
    return new Promise((resolve, reject) => {


      const httprequest = new XMLHttpRequest();
      httprequest.open('GET', 'https://localhost:4000/api/floorMap/' + floorId, true);

      httprequest.onload = function () {
        if (httprequest.status === 201) {
          console.log('Success: File uploaded');

          resolve(httprequest.response);
        } else {
          console.log('Error: File upload failed');
          reject(false);
        }
      };

      httprequest.onerror = function () {
        console.error('Error: There was a problem with the request');
        reject(false);
      };

      httprequest.send(); // Send the form data (including the file)
    });
  }
}
