import { Component } from "@angular/core";
import { CommonModule } from "@angular/common";
import { ActivatedRoute, Router, RouterLink } from "@angular/router";
import { LiftService } from "../../service/lift-service.service";

@Component({
  selector: "app-lift-create",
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
      <section>
      </section>
      <div class="background">
          <div class="shape"></div>
          <div class="shape"></div>
      </div>

      <div class="form" onclick="onclick">
          <h2>Create a new Lift</h2>
          <h3>Insert your data</h3>

          <div class="form-row">
              <div class="input-field">
                  <label for="brand">Brand</label>
                  <input data-cy="brand" type="text" placeholder="Brand" id="brand">
              </div>

              <div class="input-field">
                  <label for="brand">Model</label>
                  <input data-cy="model" type="text" placeholder="Model" id="model">
              </div>
          </div>
          <div class="form-row">
              <div class="input-field">
                  <label for="brand">Serial Number</label>
                  <input data-cy="serialNumber" type="text" placeholder="Serial Number" id="serialNumber">
              </div>

              <div class="input-field">
                  <label for="description">Description</label>
                  <input data-cy="description" type="text" placeholder="Description" id="description">
              </div>
          </div>
          <div class="error-box" [ngClass]="{'show': showError}">
              <p>{{ errorText }}</p>
          </div>
          <div class="success-box" [ngClass]="{'show': showSuccess}">
              <p>Lift created successfully!</p>
          </div>
          <button data-cy="create-button" class="submit-button" type="button" (click)="createLift()">Submit</button>
      </div>

  `,
  styleUrls: ["./liftCreate.component.css"]

})

export class LiftCreateComponent {
  liftService: LiftService;
  route: ActivatedRoute;
  router: Router;
  buildingCode: string | null = "";
  str: string = "";
  floorIds: string[] = [];
  // Error box variables
  showError: boolean = false;
  errorText: string = "Error: Something went wrong!";
  // Success box variables
  showSuccess: boolean = false;

  constructor(liftService: LiftService, route: ActivatedRoute, router: Router) {
    this.liftService = liftService;
    this.route = route;
    this.router = router;
    this.route.params.subscribe(params => {
      this.buildingCode = params["buildingCode"];
      this.str = params["floorList"];
    });
  }

  createLift() {
    let brand = "";
    let model = "";
    let serialNumber = "";
    let description = "";

    this.floorIds = this.str.split(",");

    if (document.getElementsByTagName("input")[0].value != "") {
      brand = document.getElementsByTagName("input")[0].value;
    }

    if (document.getElementsByTagName("input")[1].value != "") {
      model = document.getElementsByTagName("input")[1].value;
    }

    if (brand !== "" && model === "") {
      this.showErrorMessage("Model is required");
      return;
    }

    if (document.getElementsByTagName("input")[2].value != "") {
      serialNumber = document.getElementsByTagName("input")[2].value;
    }

    if (serialNumber.includes(" ")) {
      this.showErrorMessage("Serial Number cannot contain spaces");
      return;
    }

    if (document.getElementsByTagName("input")[3].value != "") {
      description = document.getElementsByTagName("input")[3].value;
    }

    this.liftService.createLift(this.buildingCode, this.floorIds, brand, model, serialNumber, description).then(() => {
        this.showSuccess = true;
        setTimeout(() => {
          this.router.navigate(["/lift"]);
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
