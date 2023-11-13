import { Component, inject } from "@angular/core";
import { CommonModule } from "@angular/common";
import { RouterLink } from "@angular/router";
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
      <img src="assets/isepinho.svg" alt="ISEP" class="isep">
    </nav>
    <section>
    </section>
    <div class="background">
      <div class="shape"></div>
      <div class="shape"></div>
    </div>
    <!--  -->

    <!-- ... your other HTML code ... -->

    <div class="form" onclick="onclick">
      <h2>Create a new Robot</h2>
      <h3>Insert your data</h3>

      <div class="form-row">
        <div class="input-field">
          <label for="buildingCode">Building Code</label>
          <input type="text" placeholder="Building Code" id="buildingCode">
        </div>

        <div class="input-field">
          <label for="buildingName">Building Name</label>
          <input type="text" placeholder="Building Name" id="buildingName">
        </div>
      </div>

      <div class="form-row">
        <div class="input-field">
          <label for="length">Max Length</label>
          <input type="text" placeholder="Max Length" id="length">
        </div>

        <div class="input-field">
          <label for="width">Max Width</label>
          <input type="text" placeholder="Max Width" id="width">
        </div>
      </div>

      <div class="form-row">
        <div class="description-field">
          <label for="description">Description</label>
          <textarea placeholder="Description" id="description"></textarea>
        </div>
      </div>
      <button class="submit-button" type="button" (click)="createBuilding()">Submit</button>
    </div>

    <!-- ... your other HTML code ... -->


    <!--  -->

  `,
  styleUrls: ["./robotCreate.component.css"]

})

export class RobotCreateComponent {
  robotService: RobotService = inject(RobotService);

  constructor() {
  }

  createBuilding() {

  /*  const buildingCode = document.getElementsByTagName("input")[0].value;
    const name = document.getElementsByTagName("input")[1].value;
    const maxLength = Number(document.getElementsByTagName("input")[2].value);
    const maxWidth = Number(document.getElementsByTagName("input")[3].value);
    const description = document.getElementsByTagName("textarea")[0].value;

    // Rest of your code
    if (buildingCode == "" || name == "" || isNaN(maxLength) || isNaN(maxWidth) || description == "") {
      alert("Please fill in all fields");
      return;
    }
    this.buildingService.createBuilding(buildingCode, name, maxLength, maxWidth, description).then(result => {
      alert("Building created successfully with status: " + result);
    }).catch(error => {
      alert("Error creating building: " + error);
    }); */
  }
}
