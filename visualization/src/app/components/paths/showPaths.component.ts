import {Component} from "@angular/core";
import {CommonModule} from "@angular/common";
import {ActivatedRoute, RouterLink} from "@angular/router";
import {HousingLocationComponent} from "../housing-location/housing-location.component";
import {PathsService} from "../../service/path-service.service";

@Component({
  selector: "app-passage-list-from-building",
  standalone: true,
  imports: [CommonModule, RouterLink, HousingLocationComponent],
  template: `
      <nav>
          <a [routerLink]="['/home']">
              <i class="fa fa-home" aria-hidden="true"></i> Home
          </a>
          <!-- <a href="#about">About Us</a> -->
          <img src="../../../assets/isepinho.png" alt="ISEP" class="isep">
      </nav>
      <div class="card-container">
          <div class="card-body">
              <div class="details">
                  <p><strong>Path between Buildings: </strong>{{ building }}</p>
                  <p><strong>Path between Floors: </strong>{{ floor }}</p>
                  <p><strong>Path between Rooms: </strong>{{ path }}</p>
              </div>
          </div>
      </div>
      <div class="information-text" [ngClass]="{'show': showInformation}">
          <p>There is no possible path between these rooms!</p>
      </div>
  `,
  styleUrls: ["./showPaths.component.scss"]

})

export class ShowPathsComponent {
  showInformation: boolean = false;
  route: ActivatedRoute;
  pathService: PathsService;
  roomNumberA: string;
  roomNumberB: string;
  paths: any[] = [];
  building: string = "";
  floor: string = "";
  path: string = "";

  constructor(pathsService: PathsService, route: ActivatedRoute) {
    this.pathService = pathsService;
    this.route = route;
    this.roomNumberA = this.route.snapshot.paramMap.get('roomNumberA') ?? "";
    this.roomNumberB = this.route.snapshot.paramMap.get('roomNumberB') ?? "";
    this.getPaths(this.roomNumberA, this.roomNumberB);
  }

  getPaths(roomNumberA: string, roomNumberB: string) {
    this.pathService.getPaths(roomNumberA, roomNumberB)
      .then((paths: any) => {
        console.log(paths);

        let jsonString: string;

        if (typeof paths === 'string') {
          jsonString = paths;
        } else if (typeof paths === 'object') {
          // Assuming paths is an object and you want to convert it to JSON
          jsonString = JSON.stringify(paths);
        } else {
          console.error('Unexpected type for paths:', typeof paths);
          this.showInformation = true;
          return;
        }

        const index = jsonString.indexOf('{');
        const pathData = JSON.parse(jsonString.substring(index));

        this.building = pathData.building;
        this.floor = pathData.floor;
        this.path = pathData.path;

        if (pathData.length === 0) {
          this.showInformation = true;
        }

      })
      .catch((error: any) => {
        console.log(error);
        this.showInformation = true;
      });
  }
}
