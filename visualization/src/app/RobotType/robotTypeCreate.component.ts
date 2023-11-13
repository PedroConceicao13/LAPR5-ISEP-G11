import { Component, inject } from "@angular/core";
import { CommonModule } from "@angular/common";
import { ActivatedRoute, RouterLink } from "@angular/router";
import {RobotTypeService} from "../service/robotType-service.service";

@Component({
  selector: "app-robot-type-create",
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
      <h2>Create a new Robot Type</h2>
      <h3>Insert your data</h3>

      <div class="form-row">
        <div class="room-field">
          <label for="roomCategory">Task Type</label>
          <select id="roomCategory" multiple #taskTypeSelect>
            <option value="SURVEILLANCE">Surveillance</option>
            <option value="DELIVERY">Delivery</option>
          </select>
        </div>
        <div class="input-field">
          <label for="code">Code</label>
          <input type="text" placeholder="Code" id="code">
        </div>
      </div>
      <div class="formit">
      <button class="choose-button" type="button" (click)="addSelectedTaskTypes(taskTypeSelect)">Add Task Type</button>
      </div>
      <div class="forming">
        <div class="input-field">
          <label for="brand">Brand</label>
          <input type="text" placeholder="Brand" id="brand">
        </div>

        <div class="input-field">
          <label for="model">Model</label>
          <input type="text" placeholder="Model" id="model">
        </div>
      </div>

      <button class="submit-button" type="button" (click)="createRobotType()">Submit</button>
    </div>

    <!-- ... your other HTML code ... -->


    <!--  -->

  `,
  styleUrls: ["../Room/roomCreate.component.css"]

})

export class RobotTypeCreateComponent {
  robotTypeService: RobotTypeService = inject(RobotTypeService);
  selectedOptions: string[] = [];

  constructor() {
  }

  createRobotType() {
    const code = document.getElementsByTagName("input")[0].value;
    const brand = document.getElementsByTagName("input")[1].value;
    const model = document.getElementsByTagName("input")[2].value;

    if (code === "" || brand === "" || model === "") {
      alert("Please fill all the fields");
    } else {
      if (this.selectedOptions.length === 0) {
        alert("Please select or add at least one task type");
      } else {
        this.robotTypeService.createRobotType(code, brand, model, this.selectedOptions)
          .then(result => {
            alert("Robot Type created successfully " + result);
          }).catch(error => {
          alert("Error creating Robot Type: " + error);
        });
      }
    }
  }

  addSelectedTaskTypes(taskTypeSelect: HTMLSelectElement) {
    const selectedTaskTypes = Array.from(taskTypeSelect.selectedOptions).map(option => option.value);

    if (selectedTaskTypes.length > 0) {
      // Filter out duplicates before adding to the main array
      this.selectedOptions = [...new Set(this.selectedOptions.concat(selectedTaskTypes))];
      taskTypeSelect.selectedIndex = -1; // Reset the selected options in the dropdown
    }
  }
}
