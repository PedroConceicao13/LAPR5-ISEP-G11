import { Component } from "@angular/core";
import { CommonModule } from "@angular/common";
import { ActivatedRoute, Router, RouterLink } from "@angular/router";
import { RobotService } from "../../service/robot-service.service";

@Component({
  selector: "app-building-create",
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
      <nav>
          <a [routerLink]="['/homeFleet']">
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
      <section>
      </section>
      <div class="background">
          <div class="shape"></div>
          <div class="shape"></div>
      </div>

      <div class="form" onclick="onclick">
          <h2>Create a new Robot</h2>
          <h3>Insert your data</h3>

          <div class="form-row">
              <div class="input-field">
                  <label for="nickname">Nickname: </label>
                  <input data-cy="nickname" type="text" placeholder="Nickname" id="nickname">
              </div>

              <div class="input-field">
                  <label for="serialNumber">Serial Number</label>
                  <input data-cy="serialNumber" type="text" placeholder="Serial Number" id="serialNumber">
              </div>
          </div>

          <div class="form-row">
              <div class="input-field">
                  <label for="code">Code</label>
                  <input data-cy="code" type="text" placeholder="Code" id="code">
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
              <p>Robot created successfully!</p>
          </div>
          <button data-cy="create-button" class="submit-button" type="button" (click)="createRobot()">Submit</button>
      </div>

  `,
  styleUrls: ["../room/roomCreate.component.css"]

})

export class RobotCreateComponent {
  robotService: RobotService;
  route: ActivatedRoute;
  router: Router;
  robotTypeCode: string | null = "";
  showError: boolean = false;
  errorText: string = "Error: Something went wrong!";
  // Success box variables
  showSuccess: boolean = false;

  constructor(robotService: RobotService, route: ActivatedRoute, router: Router) {
    this.robotService = robotService;
    this.route = route;
    this.router = router;
    this.robotTypeCode = this.route.snapshot.paramMap.get("robotTypeCode");
  }

  createRobot() {

    const nickname = document.getElementsByTagName("input")[0].value;
    const serialNumber = document.getElementsByTagName("input")[1].value;
    const code = document.getElementsByTagName("input")[2].value;
    let description = "";

    if (nickname === "" || serialNumber === "" || code === "") {
      this.showErrorMessage("Please fill in all mandatory fields");
      return;
    }

    if (document.getElementsByTagName("textarea")[0].value !== "") {
      description = document.getElementsByTagName("textarea")[0].value;
    }


    this.robotService.createRobot(nickname, serialNumber, code, description, this.robotTypeCode).then(() => {
      this.showSuccess = true;
      setTimeout(() => {
        this.router.navigate(["/robot"]);
      }, 2000);
    }).catch((error: any) => {
      this.showErrorMessage(error.errorText);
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
