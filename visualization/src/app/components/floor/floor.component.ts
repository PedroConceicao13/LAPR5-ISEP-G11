import { Component } from "@angular/core";
import { CommonModule } from "@angular/common";
import { RouterLink } from "@angular/router";
import { FloorService } from "../../service/floor-service.service";
import { Floor } from "../../model/floor";


@Component({
  selector: 'app-floor-list',
   standalone: true,
    imports: [CommonModule, RouterLink],
  template: `
      <nav>
          <a [routerLink]="['/homeCampus']">
              <i class="fa fa-home" aria-hidden="true"></i> Home
          </a>
          <!-- <a href="#about">About Us</a> -->
          <a [routerLink]="['/listBuildingToListFloors']" data-item="listFloorsOfBuildings">
              <i class="fa fa-table-cells" aria-hidden="true"></i> List Floors of Buildings
          </a>
          <a [routerLink]="['/buildingListToLoadMap']">
              <i class="fa fa-map" aria-hidden="true"></i> Load Map
          </a>
          <a [routerLink]="['/buildingsForViewMap']">
              <i class="fa fa-eye" aria-hidden="true"></i> View Map
          </a>
          <img src="../../../assets/isepinho.png" alt="ISEP" class="isep">
      </nav>
      <div class="card-container">
          <div *ngFor="let floor of floorList" class="card">
              <div class="card-body">
                  <i class="fas fa-table-cells"></i>
                  <h5 class="card-title">{{ floor.buildingCode + floor.floorNumber }}</h5>
                  <div class="details">
                      <p><strong>Building Code: </strong>{{ floor.buildingCode }}</p>
                      <p><strong>Floor Number: </strong>{{ floor.floorNumber }}</p>
                      <p><strong>Length:</strong> {{ floor.length }}</p>
                      <p><strong>Width:</strong> {{ floor.width }}</p>
                      <p *ngIf="floor.description"><strong>Description:</strong> {{ floor.description }}</p>
                  </div>
                  <a [routerLink]="['/floorEdit', floor.domain_id]" data-item="editFloor">
                      <button class="btn btn-primary">
                          <i class="fas fa-pencil"></i> Edit
                      </button>
                  </a>
              </div>
          </div>
          <div class="card">
              <a [routerLink]="['/floorListBuildings']" data-item="floorListBuildings">
                  <div class="createIcon">
                      <i class="fa fa-plus"></i>
                  </div>
              </a>
          </div>
      </div>
  `,
  styleUrls: ["./floor.component.css"]

})

export class FloorComponent {
  floorList: Floor[] = [];

    constructor(private floorService: FloorService){
      this.listFloors();
    }

    listFloors() {
      this.floorService.listFloors()
        .then((floorList: any) => {
        this.floorList = floorList;
      }).catch((err: any) => {
        console.error(err);
      });
    }
}
