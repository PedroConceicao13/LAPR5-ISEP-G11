import { Component, inject } from "@angular/core";
import { CommonModule } from "@angular/common";
import { RouterLink } from "@angular/router";
import { HousingLocation } from "../houselocation";
import { HousingService } from "../housing.service";

@Component({
  selector: "app-floor-edit",
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <nav>
      <a [routerLink]="['/home']">
        <i class="fa fa-home" aria-hidden="true"></i> Home
      </a>
      <a href="#about">About Us</a>
      <img src="assets/isepinho.png" alt="ISEP" class="isep">
    </nav>
    <div class="background">
      <div class="shape"></div>
      <div class="shape"></div>
    </div>

    <div class="form" onclick="onclick">
      <h2>Editing Passage</h2>
      <h3>Insert your data</h3>

      <div class="form-row">
        <div class="name-field">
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
      <button class="submit-button" type="button" (click)="editBuilding()">Submit</button>
    </div>
  `,
  styleUrls: ["./passageCreate.component.css"]

})

export class PassageEditComponent {
  housingLocationList: HousingLocation[] = [];
  housingService: HousingService = inject(HousingService);
  filteredLocationList: HousingLocation[] = [];

  constructor() {
    this.housingLocationList = this.housingService.housingLocationList;
    this.filteredLocationList = this.housingLocationList;
  }

  editBuilding() {

    const code = document.getElementsByTagName("input")[0].value;
    const name = document.getElementsByTagName("input")[1].value;
    const length = document.getElementsByTagName("input")[2].value;
    const width = document.getElementsByTagName("input")[3].value;
    const description = document.getElementsByTagName("textarea")[0].value;


    if (this.housingService.createPassage(code, name, length, width, description)) {

      alert("Building edited successfully");

    } else {
      alert("Building Creation Failed");
    }


  }

}
