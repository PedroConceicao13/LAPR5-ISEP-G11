import {Component, inject} from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from "@angular/router";
import {HousingLocationComponent} from "../housing-location/housing-location.component";
import {HousingLocation} from "../houselocation";
import {HousingService} from "../housing.service";
import routes from "../routes";
import { BuildingService } from "../service/building-service.service";

@Component({
  selector: 'app-building-edit',
  standalone: true,
  imports: [CommonModule, RouterLink],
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
      <h2>Editing the Building {{buildingCode}}</h2>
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
  styleUrls: ["./buildingCreate.component.css"]

})

export class BuildingEditComponent{
  buildingService: BuildingService = inject(BuildingService);
  route: ActivatedRoute = inject(ActivatedRoute);
  buildingCode: string | null = "";

  constructor() {
    this.buildingCode = this.route.snapshot.paramMap.get('id');
  }

  editBuilding(){

    const name = document.getElementsByTagName("input")[0].value;
    const maxLength = Number(document.getElementsByTagName("input")[1].value);
    const maxWidth = Number(document.getElementsByTagName("input")[2].value);
    const description = document.getElementsByTagName("textarea")[0].value;

    this.buildingService.editBuilding(this.buildingCode, name, maxLength, maxWidth, description).then(result => {
      alert("Building edited successfully with status " + result);
    }).catch((err: any) => {
      console.error(err);
      alert("Error editing building!");
    });
  }

}
