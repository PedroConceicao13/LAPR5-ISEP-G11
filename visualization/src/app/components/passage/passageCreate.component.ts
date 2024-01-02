import { Component } from "@angular/core";
import { CommonModule } from "@angular/common";
import { Router, RouterLink } from "@angular/router";
import { FloorService } from "../../service/floor-service.service";
import { PassageService } from "../../service/passage-service.service";
import { Floor } from "../../model/floor";

@Component({
  selector: "app-floor-create",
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
          <div *ngFor="let floor of floorList" class="card" [class.selected]="isCardSelected(floor)"
               (click)="toggleSelection(floor)" [attr.data-cy]="floor.buildingCode + floor.floorNumber">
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
          <div class="error-box" [ngClass]="{'show': showError}">
              <p>{{ errorText }}</p>
          </div>
          <div class="success-box" [ngClass]="{'show': showSuccess}">
              <p>Passage created successfully!</p>
          </div>
          <button data-cy="create-button" class="dynamic-button" type="button" (click)="createPassage()"
                  [disabled]="isSubmitDisabled()">Submit
          </button>
      </div>
  `,
  styleUrls: ["./passage.component.scss"]
})

export class PassageCreateComponent {
  // Error box variables
  showError: boolean = false;
  errorText: string = "Error: Something went wrong!";
  // Success box variables
  showSuccess: boolean = false;

  // Selection
  selectedFloors: Floor[] = [];

  floorService: FloorService;
  floorList: Floor[] = [];

  passageService: PassageService;
  router: Router;

  constructor(passageService: PassageService, floorService: FloorService, router: Router) {
    this.router = router;
    this.passageService = passageService;
    this.floorService = floorService;
    this.listFloors();
  }

  listFloors() {
    this.floorService.listFloors()
      .then((floorList: any) => {
        this.floorList = floorList;
      }).catch((err: any) => {
      this.showErrorMessage(err.message);
    });
  }

  createPassage() {
    // check if two floors are selected
    if (this.selectedFloors.length !== 2) {
      this.showErrorMessage("You must select 2 floors");
      return;
    }

    this.passageService.createPassage(this.selectedFloors[0], this.selectedFloors[1])
      .then(
        () => {
          this.showSuccess = true;
          setTimeout(() => {
            this.router.navigate(["/passage"]);
          }, 2000);
        }
      ).catch(
      (err: any) => {
        this.showErrorMessage(err);
      }
    )
    ;
  }

  toggleSelection(floor: any) {
    const index = this.selectedFloors.indexOf(floor);
    if (index > -1) {
      // Already selected, remove selection
      this.selectedFloors.splice(index, 1);
      return;
    }

    // if 2 floors are already selected
    if (this.selectedFloors.length == 2) {
      this.showErrorMessage("You can only select 2 floors at a time");
      return;
    }

    this.selectedFloors.push(floor);
  }

  isCardSelected(floor: any): boolean {
    return this.selectedFloors.includes(floor);
  }

  isSubmitDisabled(): boolean {
    return this.selectedFloors.length !== 2;
  }

  showErrorMessage(message: string) {
    this.errorText = message;
    this.showError = true;

    setTimeout(() => {
      this.hideError();
    }, 2000);
  }

  hideError() {
    this.showError = false;
  }
}
