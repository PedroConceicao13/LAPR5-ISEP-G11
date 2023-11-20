import { Component, inject } from "@angular/core";
import { CommonModule } from "@angular/common";
import { ActivatedRoute, RouterLink } from "@angular/router";
import { BuildingService } from "../service/building-service.service";
import { RobotService } from "../service/robot-service.service";
import { RobotComponent } from "./robot.component";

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
      <img src="assets/isepinho.png" alt="ISEP" class="isep">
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
          <input type="text" placeholder="Nickname" id="nickname">
        </div>

        <div class="input-field">
          <label for="serialNumber">Serial Number</label>
          <input type="text" placeholder="Serial Number" id="serialNumber">
        </div>
      </div>

      <div class="form-row">
        <div class="input-field">
          <label for="code">Code</label>
          <input type="text" placeholder="Code" id="code">
        </div>
      </div>

      <div class="form-row">
        <div class="description-field">
          <label for="description">Description</label>
          <textarea placeholder="Description" id="description"></textarea>
        </div>
      </div>
      <div class="error-box" [ngClass]="{'show': showError}">
        <p>{{ errorText }}</p>
      </div>
      <div class="success-box" [ngClass]="{'show': showSuccess}">
        <p>Robot created successfully!</p>
      </div>
      <button class="submit-button" type="button" (click)="createRobot()">Submit</button>
    </div>

  `,
  styleUrls: ["../Room/roomCreate.component.css"]

})

export class RobotCreateComponent {
  robotService: RobotService = inject(RobotService);
  route: ActivatedRoute = inject(ActivatedRoute);
  robotTypeCode: string | null = "";
  showError: boolean = false;
  errorText: string = "Error: Something went wrong!";
  // Success box variables
  showSuccess: boolean = false;

  constructor() {
    this.robotTypeCode = this.route.snapshot.paramMap.get('robotTypeCode');
  }

  createRobot() {

    const nickname = document.getElementsByTagName("input")[0].value;
    const serialNumber = document.getElementsByTagName("input")[1].value;
    const code = document.getElementsByTagName("input")[2].value;
    const description = document.getElementsByTagName("textarea")[0].value;

    this.robotService.createRobot(nickname, serialNumber, code, description, this.robotTypeCode).then((result: any) => {
      this.showSuccess = true;
      setTimeout(() => {
        window.location.href = "/robot"
      }, 2000);
    }).catch((error: any) => {
      this.showErrorMessage(error.error.message);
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
