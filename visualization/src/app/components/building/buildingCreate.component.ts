import { Component } from "@angular/core";
import { CommonModule } from "@angular/common";
import { Router, RouterLink } from "@angular/router";
import { BuildingService } from "../../service/building-service.service";

@Component({
  selector: "app-building-create",
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
      <nav>
          <a [routerLink]="['/homeCampus']">
              <i class="fa fa-home" aria-hidden="true"></i> Home
          </a>
          <!-- <a href="#about">About Us</a> -->
          <img src="../../../assets/isepinho.png" alt="ISEP" class="isep">
          <div class="logout">
              <a [routerLink]="['/']">
                  <i class="fa fa-sign-out" aria-hidden="true"></i> Logout
              </a>
          </div>
      </nav>

      <div class="form" onclick="onclick">
          <h2>Create a new Building</h2>
          <h3>Insert your data</h3>

          <div class="form-row">
              <div class="input-field">
                  <label for="buildingCode">Building Code</label>
                  <input data-cy="buildingCode" type="text" placeholder="Building Code" id="buildingCode">
              </div>

              <div class="input-field">
                  <label for="buildingName">Building Name</label>
                  <input data-cy="buildingName" type="text" placeholder="Building Name" id="buildingName">
              </div>
          </div>

          <div class="form-row">
              <div class="input-field">
                  <label for="length">Max Length</label>
                  <input data-cy="length" type="text" placeholder="Max Length" id="length">
              </div>

              <div class="input-field">
                  <label for="width">Max Width</label>
                  <input data-cy="width" type="text" placeholder="Max Width" id="width">
              </div>
          </div>

          <div class="form-row">
              <div class="description-field">
                  <label for="description">Description</label>
                  <textarea data-cy="description" placeholder="Description" id="description"></textarea>
              </div>
          </div>
          <div class="error-box" [ngClass]="{'show': showError}">
              <p>{{ errorText }}</p>
          </div>
          <div class="success-box" [ngClass]="{'show': showSuccess}">
              <p>Building created successfully!</p>
          </div>
          <button data-cy="create-button" class="dynamic-button" type="button" (click)="createBuilding()">Submit
          </button>
      </div>

  `,
  styleUrls: [".//buildingCreate.component.css"]

})

export class BuildingCreateComponent {
  buildingService: BuildingService;
  router: Router;
  showError: boolean = false;
  errorText: string = "Error: Something went wrong!";
  // Success box variables
  showSuccess: boolean = false;

  constructor(buildingService: BuildingService, router: Router) {
    this.buildingService = buildingService;
    this.router = router;
  }

  createBuilding() {

    const buildingCode = document.getElementsByTagName("input")[0].value;
    let name = "";
    const maxLength = Number(document.getElementsByTagName("input")[2].value);
    const maxWidth = Number(document.getElementsByTagName("input")[3].value);
    let description = "";

    if (buildingCode == "" || isNaN(maxLength) || isNaN(maxWidth)) {
      this.showErrorMessage("Please fill in all mandatory fields");
      return;
    }

    if (document.getElementsByTagName("input")[1].value != "") {
      name = document.getElementsByTagName("input")[1].value;
    }

    if (document.getElementsByTagName("textarea")[0].value != "") {
      description = document.getElementsByTagName("textarea")[0].value;
    }

    this.buildingService.createBuilding(buildingCode, name, maxLength, maxWidth, description).then(() => {
        this.showSuccess = true;
        setTimeout(() => {
          this.router.navigate(["/building"]);
        }, 2000);
      }
    ).catch(
      (err: any) => {
        this.showErrorMessage(err);
      });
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
