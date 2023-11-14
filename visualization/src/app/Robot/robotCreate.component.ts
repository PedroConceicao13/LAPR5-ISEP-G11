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
      <a href="#about">About Us</a>
      <img src="assets/isepinho.png" alt="ISEP" class="isep">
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
      <button class="submit-button" type="button" (click)="createRobot()">Submit</button>
    </div>

  `,
  styleUrls: ["./robotCreate.component.css"]

})

export class RobotCreateComponent {
  robotService: RobotService = inject(RobotService);
  route: ActivatedRoute = inject(ActivatedRoute);
  robotTypeId: string | null = "";

  constructor() {
    this.robotTypeId = this.route.snapshot.paramMap.get('domainId');
  }

  createRobot() {

    const nickname = document.getElementsByTagName("input")[0].value;
    const serialNumber = document.getElementsByTagName("input")[1].value;
    const code = document.getElementsByTagName("input")[2].value;
    const description = document.getElementsByTagName("textarea")[0].value;

    this.robotService.createRobot(nickname, serialNumber, code, description, this.robotTypeId).then(result => {
      alert("Robot created successfully with status: " + result);
    }).catch(error => {
      alert("Error creating robot: " + error);
    });
  }
}
