import { Component, inject } from "@angular/core";
import { CommonModule } from "@angular/common";
import { RouterLink } from "@angular/router";
import { HousingLocationComponent } from "../housing-location/housing-location.component";
import { HousingLocation } from "../houselocation";
import { HousingService } from "../housing.service";
import routes from "../routes";
import { BuildingService } from "../service/building-service.service";
import {FormsModule} from "@angular/forms";

@Component({
  selector: "app-building-create",
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  template: `
    <nav>
      <a [routerLink]="['/home']">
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
      <h2>Choose the Min and Max number of floors</h2>
      <h3>Insert your data</h3>

      <div class="form-row">
        <div class="input-field">
          <label for="Min Floors">Min Floors</label>
          <input type="text" placeholder="Min Floors" id="min" [(ngModel)]="minFloors">
        </div>

        <div class="input-field">
          <label for="Max Floors">Max Floors</label>
          <input type="text" placeholder="Max Floors" id="max" [(ngModel)]="maxFloors">
        </div>
      </div>
      <a [routerLink]="['/listBuildingWithMinAndMax', minFloors, maxFloors]" >
        <button class="btn btn-primary">
          <i class="fas fa-pencil"></i> Submit
        </button>
      </a>
    </div>

  `,
  styleUrls: ["./buildingCreate.component.css"]

})

export class ChooseMinAndMaxFloorsComponent {
  buildingService: BuildingService = inject(BuildingService);
  minFloors:number = 0;
  maxFloors:number = 0;

  constructor() {
  }
}
