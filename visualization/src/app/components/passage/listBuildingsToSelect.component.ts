import { Component } from "@angular/core";
import { CommonModule } from "@angular/common";
import { RouterLink } from "@angular/router";
import { BuildingService } from "../../service/building-service.service";
import { Building } from "../../model/building";

@Component({
  selector: "app-building-list",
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
          <h2>Select a Building to list floors with passages</h2>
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
                  <a [routerLink]="['/listFloorsOfBuildingWithPassages', building.buildingCode]"
                     [attr.data-cy]="'selectBuilding-' + building.buildingCode">
                      <button class="btn btn-primary">
                          <i class="fas fa-hand-pointer"></i> Select
                      </button>
                  </a>
              </div>
          </div>
      </div>


  `,
  styleUrls: ["../lift/liftSelectBuilding.component.css"]

})

export class ListBuildingsToSelectComponent {
  buildingList: Building[] = [];

  constructor(private buildingService: BuildingService) {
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

}
