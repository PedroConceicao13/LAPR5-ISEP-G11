import { Component } from "@angular/core";
import { CommonModule } from "@angular/common";
import { ActivatedRoute, Router, RouterLink } from "@angular/router";
import { RobotTypeService } from "../../service/robotType-service.service";

@Component({
  selector: "app-robot-type-create",
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
      <nav>
          <a [routerLink]="['/homeFleet']">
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
          <h2>Create a new Robot Type</h2>
          <h3>Insert your data</h3>

          <div class="form-row">
              <div class="description-field">
                  <label for="code">Code</label>
                  <input data-cy="code" type="text" placeholder="Code" id="code">
              </div>
          </div>
          <div class="form-row">
              <div class="input-field">
                  <label for="brand">Brand</label>
                  <input data-cy="brand" type="text" placeholder="Brand" id="brand">
              </div>

              <div class="input-field">
                  <label for="model">Model</label>
                  <input data-cy="model" type="text" placeholder="Model" id="model">
              </div>
          </div>
          <div class="error-box" [ngClass]="{'show': showError}">
              <p>{{ errorText }}</p>
          </div>
          <div class="success-box" [ngClass]="{'show': showSuccess}">
              <p>Robot Type created successfully!</p>
          </div>
          <button data-cy="create-button" class="submit-button" type="button" (click)="createRobotType()">Submit
          </button>
      </div>


  `,
  styleUrls: ["robotTypeCreate.component.css"]

})

export class RobotTypeCreateComponent {
  robotTypeService: RobotTypeService;
  taskTypesList: string[] = [];
  str: string = "";
  route: ActivatedRoute;
  router: Router;
  // Error box variables
  showError: boolean = false;
  errorText: string = "Error: Something went wrong!";
  // Success box variables
  showSuccess: boolean = false;

  constructor(router: Router, robotTypeService: RobotTypeService, route: ActivatedRoute) {
    this.router = router;
    this.robotTypeService = robotTypeService;
    this.route = route;
    this.str = this.route.snapshot.paramMap.get("selectedTaskTypes") || "";
  }

  createRobotType() {
    const code = document.getElementsByTagName("input")[0].value;
    const brand = document.getElementsByTagName("input")[1].value;
    const model = document.getElementsByTagName("input")[2].value;
    this.taskTypesList = this.str.split(",");

    if (code === "" || brand === "" || model === "") {
      this.showErrorMessage("Please fill all the fields!");
    }

    this.robotTypeService.createRobotType(code, brand, model, this.taskTypesList)
      .then(
        () => {
          this.showSuccess = true;
          setTimeout(() => {
            this.router.navigate(["/robotType"]);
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
