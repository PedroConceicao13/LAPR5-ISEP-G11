import { Component, inject } from "@angular/core";
import { CommonModule } from "@angular/common";
import {ActivatedRoute, Router, RouterLink} from "@angular/router";
import { BuildingService } from "../../service/building-service.service";
import { Building } from "../../model/building";

@Component({
  selector: "app-building-list",
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
      <nav>
          <a [routerLink]="['/homeTask']">
              <i class="fa fa-home" aria-hidden="true"></i> Home
          </a>
          <!-- <a href="#about">About Us</a> -->
          <img src="../../../assets/isepinho.png" alt="ISEP" class="isep">
      </nav>
      <div class="card-container">
          <h2>Choose a Building</h2>
          <div *ngFor="let building of buildingList" class="card">
              <div class="card-body">
                  <i class="fas fa-building"></i>
                  <h5 class="card-title">{{ building.buildingCode }}</h5>
                  <div class="details">
                      <p *ngIf="building.name"><strong>Name:</strong> {{ building.name }}</p>
                      <p><strong>Max Length:</strong> {{ building.maxLength }}</p>
                      <p><strong>Max Width:</strong> {{ building.maxWidth }}</p>
                      <p *ngIf="building.description"><strong>Description:</strong> {{ building.description }}</p>
                  </div>

                  <button class="submit-button" (click)="select(building.buildingCode)" >Select
                  </button>

                  <!-- <a [routerLink]="['/floorListForRequisition', building.buildingCode]"
                     [attr.data-cy]="'building-select-' + building.buildingCode">
                      <button class="btn btn-primary">
                          <i class="fas fa-check"></i> Choose
                      </button>
                  </a> -->
              </div>
          </div>
      </div>
  `,
  styleUrls: ["taskRequisition.component.css"]

})

export class ListBuildingsForRequisitionComponent {
  buildingService: BuildingService;
  router: Router;
  taskType: string;
  route: ActivatedRoute;
  buildingList: Building[] = [];

  constructor(buildingService: BuildingService, route: ActivatedRoute, router: Router) {
    this.buildingService = buildingService;
    this.route = route;
    this.router = router;
    this.taskType = this.route.snapshot.paramMap.get('taskType') ?? "";
    this.listBuildings();
  }

  listBuildings() {
    this.buildingService.listBuildings()
      .then((buildingList: any) => {
        this.buildingList = buildingList;
      })
      .catch((err: any) => {
        console.error(err);
      });
  }

  select(buildingCode: string) {
    // get the buildingCode of the selected building
    this.router.navigate(["/floorListForRequisition/" + buildingCode + "/" + this.taskType]);
  }
}
