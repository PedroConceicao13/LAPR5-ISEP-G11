import { Injectable } from "@angular/core";

@Injectable({
  providedIn: "root"
})

export class PathsService {

  constructor() {
  }

  getPaths(roomNumberA: string | null, roomNumberB: string | null) {
    return new Promise((resolve, reject) => {

      const url = 'http://localhost:5000/rooms?param1='+roomNumberA+'&param2='+roomNumberB ;
      const httpRequest = new XMLHttpRequest();
      httpRequest.open('GET', url, true);

      //let response;
      httpRequest.onload = function () {

        resolve(httpRequest.responseText);

      }
      httpRequest.send();

    });
  }

}
