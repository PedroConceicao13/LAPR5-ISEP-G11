import { Component } from "@angular/core";
import { CommonModule } from "@angular/common";
import { RouterLink } from "@angular/router";
import { HousingLocationComponent } from "../housing-location/housing-location.component";
import { BuildingService } from "../../service/building-service.service";
import { Building } from "../../model/building";

@Component({
  selector: "app-floor-list",
  standalone: true,
  imports: [CommonModule, RouterLink, HousingLocationComponent],
  template: `
      <nav>
          <a [routerLink]="['/homeCampus']">
              <i class="fa fa-home" aria-hidden="true"></i> Home
          </a>
          <!-- <a href="#about">About Us</a> -->
          <img src="../../../assets/isepinho.png" alt="ISEP" class="isep">
      </nav>
      <div class="card-container">
          <div *ngFor="let building of buildingList" class="card" [class.selected]="isCardSelected(building)"
               (click)="toggleSelection(building)" [attr.data-cy]="building.buildingCode">
              <div class="card-body">
                  <i class="fas fa-building"></i>
                  <h5 class="card-title">{{ building.buildingCode }}</h5>
                  <div class="details">
                      <p *ngIf="building.name"><strong>Name:</strong> {{ building.name }}</p>
                      <p><strong>Max Length:</strong> {{ building.maxLength }}</p>
                      <p><strong>Max Width:</strong> {{ building.maxWidth }}</p>
                      <p *ngIf="building.description"><strong>Description:</strong> {{ building.description }}</p>
                  </div>
              </div>
          </div>
      </div>
      <div class="error-box" [ngClass]="{'show': showError}">
          <p>{{ errorText }}</p>
      </div>
      <button data-cy="create-button" class="dynamic-button" type="button" (click)="selectBuilding()"
              [disabled]="isChooseDisabled()">Select
      </button>
  `,
  styleUrls: ["./passage.component.scss"]

})

export class PassageSelectBuildingsComponent {
  // Error box variables
  showError: boolean = false;
  errorText: string = "Error: Something went wrong!";

  // Selection
  selectedBuildings: Building[] = [];

  buildingList: Building[] = [];

  constructor(private buildingService: BuildingService) {
    this.listBuildings();
  }

  listBuildings() {
    this.buildingService.listBuildings()
      .then((buildingList: any) => {
        this.buildingList = buildingList;
      }).catch((err: any) => {
      this.showErrorMessage(err.message);
    });
  }

  selectBuilding() {
    if (this.selectedBuildings.length === 2) {
      window.location.href = "/listPassage/" + this.selectedBuildings[0].buildingCode + "/" + this.selectedBuildings[1].buildingCode;
    }
  }

  isChooseDisabled() {
    return this.selectedBuildings.length !== 2;
  }

  toggleSelection(building: any) {
    const index = this.selectedBuildings.indexOf(building);
    if (index > -1) {
      // Already selected, remove selection
      this.selectedBuildings.splice(index, 1);
      return;
    }

    // if 2 floors are already selected
    if (this.selectedBuildings.length == 2) {
      this.showErrorMessage("You can only select 2 floors at a time");
      return;
    }

    this.selectedBuildings.push(building);
  }

  isCardSelected(building: any) {
    return this.selectedBuildings.indexOf(building) > -1;
  }

  showErrorMessage(message: string) {
    this.errorText = message;
    this.showError = true;

    setTimeout(() => {
      this.hideError();
    }, 3000);
  }

  hideError() {
    this.showError = false;
  }
}
