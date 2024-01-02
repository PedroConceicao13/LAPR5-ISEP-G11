import { Component } from "@angular/core";
import { CommonModule } from "@angular/common";
import { ActivatedRoute, RouterLink } from "@angular/router";
import { FloorService } from "../../service/floor-service.service";
import { Floor } from "../../model/floor";


@Component({
  selector: "app-floor-list-of-building",
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
      <nav>
          <a [routerLink]="['/homeCampus']">
              <i class="fa fa-home" aria-hidden="true"></i> Home
          </a>
          <img src="../../../assets/isepinho.png" alt="ISEP" class="isep">
      </nav>
      <div class="card-container">
          <div *ngFor="let floor of floorList" class="card">
              <div class="card-body">
                  <i class="fas fa-building"></i>
                  <h5 class="card-title">{{ floor.buildingCode + floor.floorNumber }}</h5>
                  <div class="details">
                      <p><strong>Building Code: </strong>{{ floor.buildingCode }}</p>
                      <p><strong>Floor Number: </strong>{{ floor.floorNumber }}</p>
                      <p><strong>Length:</strong> {{ floor.length }}</p>
                      <p><strong>Width:</strong> {{ floor.width }}</p>
                      <p *ngIf="floor.description"><strong>Description:</strong> {{ floor.description }}</p>
                  </div>
                  <a [routerLink]="['/roomCreate', floor.domain_id]" [attr.data-cy]="'floor-select-' + floor.domain_id">
                      <button class="btn btn-primary">
                          <i class="fas fa-check"></i> Choose
                      </button>
                  </a>
              </div>
          </div>
      </div>
  `,
  styleUrls: ["../building/buildingList.component.css"]

})

export class ListFloorsOfBuildingForRoomComponent {
  floorList: Floor[] = [];
  floorService: FloorService;
  route: ActivatedRoute;
  buildingCode: string;

  constructor(floorService: FloorService, route: ActivatedRoute) {
    this.floorService = floorService;
    this.route = route;
    this.buildingCode = this.route.snapshot.paramMap.get("buildingCode") ?? "";
    this.listFloors(this.buildingCode);
  }

  listFloors(buildingCode: string) {
    this.floorService.listFloorsOfABuilding(buildingCode)
      .then((floorList: any) => {
        this.floorList = floorList;
      }).catch((err: any) => {
      console.log(err);
    });
  }

}
