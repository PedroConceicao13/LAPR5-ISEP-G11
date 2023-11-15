import {Component, inject} from '@angular/core';
import { CommonModule } from '@angular/common';
import {ActivatedRoute, RouterLink} from '@angular/router';
import {HousingLocationComponent} from "../housing-location/housing-location.component";
import {HousingLocation} from "../houselocation";
import {HousingService} from "../housing.service";
import routes from "../routes";
import {FloorService} from "../service/floor-service.service";
import {BuildingService} from "../service/building-service.service";

@Component({
    selector: 'app-floor-create',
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
    <section>
    </section>
    <div class="background">
      <div class="shape"></div>
      <div class="shape"></div>
    </div>

    <div class="form" onclick="onclick">
    <h2>Create a new Floor</h2>
    <h3>Insert your data</h3>

      <div class="form-row">
        <div class="input-field">
          <label for="floorNumber">Floor Number</label>
          <input type="text" placeholder="Floor Number" id="floorNumber">
        </div>

        <div class="input-field">
          <label for="description">Description</label>
          <input type="text" placeholder="Description" id="description">
        </div>
      </div>

      <div class="form-row">
        <div class="input-field">
          <label for="length">Length</label>
          <input type="text" placeholder="Length" id="length">
        </div>

        <div class="input-field">
          <label for="width">Width</label>
          <input type="text" placeholder="Width" id="width">
        </div>
      </div>
      <div class="error-box" [ngClass]="{'show': showError}">
        <p>{{ errorText }}</p>
      </div>
      <div class="success-box" [ngClass]="{'show': showSuccess}">
        <p>Floor created successfully!</p>
      </div>
        <button class="submit-button" type="button" (click)="createFloor()">Submit</button>
      </div>
  `,
    styleUrls: ["./floorCreate.component.css"]

})

export class FloorCreateComponent {
  floorService : FloorService = inject(FloorService);
  route: ActivatedRoute = inject(ActivatedRoute);
  buildingCode: string | null = "";
  // Error box variables
  showError: boolean = false;
  errorText: string = "Error: Something went wrong!";
  // Success box variables
  showSuccess: boolean = false;

    constructor() {
      this.route.params.subscribe(params => {
        this.buildingCode = params['buildingCode'];
      });
    }

   createFloor() {

     const floorNumber = Number(document.getElementsByTagName("input")[0].value);
     const length = Number(document.getElementsByTagName("input")[2].value);
     const width = Number(document.getElementsByTagName("input")[3].value);
     let description = "";

     if (isNaN(floorNumber) || isNaN(length) || isNaN(width)) {
       alert("Please fill in all mandatory fields");
       return;
     }

     if (document.getElementsByTagName("input")[1].value !== "") {
       description = document.getElementsByTagName("input")[1].value;
     }

     this.floorService.createFloor(floorNumber, length, width, this.buildingCode, description).then(
       (result: any) => {
         this.showSuccess = true;
         setTimeout(() => {
           window.location.href = "/floor";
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
