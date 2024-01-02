import { Component } from "@angular/core";
import { CommonModule } from "@angular/common";
import { ActivatedRoute, RouterLink } from "@angular/router";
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
          <img src="../../../assets/isepinho.png" alt="ISEP" class="isep">
      </nav>
      <div class="card-container">
          <h2>Select floors to edit</h2>
          <div *ngFor="let floor of floorList" class="card" [class.selected]="isCardSelected(floor)"
               (click)="toggleSelection(floor)">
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
              </div>
          </div>
          <button [routerLink]="['/liftEdit', { floorList: selectedFloors , domain_id: domain_id}]"
                  class="submit-button" [disabled]="isSubmitDisabled()">Submit
          </button>
      </div>
  `,
  styleUrls: ["./liftSelectFloors.component.css"]

})

export class ListFloorsToEditLiftComponent {
  floorList: Floor[] = [];
  floorService : FloorService;
  route : ActivatedRoute;
  buildingCode: string;
  domain_id : string;
  selectedFloors: string[] = [];

  constructor(floorService: FloorService, route: ActivatedRoute) {
    this.floorService = floorService;
    this.route = route;
    this.buildingCode = this.route.snapshot.paramMap.get('buildingCode') ?? "";
    this.domain_id = this.route.snapshot.paramMap.get('domain_id') ?? "";
    this.listFloors(this.buildingCode);
  }

  listFloors(buildingCode: string) {
    this.floorService.listFloorsOfABuilding(buildingCode)
      .then((floorList: any) => {
        this.floorList = floorList;
      }).catch((err: any) => {
      console.error(err);
    });
  }

  toggleSelection(floor: any) {
    const index = this.selectedFloors.indexOf(floor.domain_id.toString());
    if (index > -1) {
      this.selectedFloors.splice(index, 1);
      return;
    }
    this.selectedFloors.push(floor.domain_id.toString());
  }

  isCardSelected(floor: any) {
    return this.selectedFloors.includes(floor.domain_id.toString());
  }

  isSubmitDisabled(): boolean {
    return this.selectedFloors.length < 2;
  }

}



