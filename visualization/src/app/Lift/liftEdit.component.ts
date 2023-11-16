import {Component, inject} from '@angular/core';
import { CommonModule } from '@angular/common';
import {ActivatedRoute, RouterLink} from '@angular/router'
import {LiftService} from "../service/lift-service.service";
import {FloorService} from "../service/floor-service.service";
import {FormsModule} from "@angular/forms";

@Component({
  selector: 'app-lift-edit',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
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
      <h2>Editing the lift</h2>
      <h3>Insert your data</h3>

      <div class="form-row">
        <div class="input-field">
          <label for="floorIds">Edit Floors</label>
          <select id="floorIds">
            <option value="">None</option>
            <option *ngFor="let floorIds of floorList" [value]="floorIds.domain_id">{{floorIds.buildingCode+floorIds.floorNumber}}</option>
          </select>
          <input type="text" placeholder="Floors" id="floorIds">
        </div>

        <div class="input-field">
          <label for="brand">Brand</label>
          <input type="text" placeholder="Brand" id="brand">
        </div>
      </div>

      <div class="form-row">
        <div class="input-field">
          <label for="serialNumber">Model</label>
          <input type="text" placeholder="Model" id="model">
        </div>

        <div class="input-field">
          <label for="serialNumber">SerialNumber</label>
          <input type="text" placeholder="Serial Number" id="serialNumber">
        </div>
      </div>

      <div class="form-row">
        <div class="input-field">
          <label for="Description">Description</label>
          <input type="text" placeholder="Description" id="description">
        </div>
        </div>

      <div class="error-box" [ngClass]="{'show': showError}">
        <p>{{ errorText }}</p>
      </div>
      <div class="success-box" [ngClass]="{'show': showSuccess}">
        <p>Lift edited successfully!</p>
      </div>
      <button class="submit-button" type="button" (click)="editLift()">Submit</button>
    </div>
  `,
  styleUrls: ["./liftEdit.component.css"]

})

export class LiftEditComponent {
  liftService: LiftService = inject(LiftService);
  floorService: FloorService = inject(FloorService);
  route: ActivatedRoute = inject(ActivatedRoute);
  buildingCode: string | null = this.route.snapshot.paramMap.get('buildingCode');
  domain_id: string | null = "";
  floorIds: string[] = [];
  // Error box variables
  showError: boolean = false;
  errorText: string = "Error: Something went wrong!";
  // Success box variables
  showSuccess: boolean = false;
  floorList: any[] = [];


  constructor() {
    this.domain_id = this.route.snapshot.paramMap.get('domain_id');
    this.listFloors(this.buildingCode);

  }

  listFloors(buildingCode: string | null) {
    this.floorService.listFloorsOfABuilding(buildingCode)
      .then((floorList: any) => {
        this.floorList = floorList;
      }).catch((err: any) => {
      console.log(err);
    });
  }

  editLift() {

    let brand = "";
    let model = "";
    let serialNumber = "";
    let description = "";

    if (document.getElementsByTagName("input")[0].value !== "") {
      brand = document.getElementsByTagName("input")[0].value;
    }

    if (document.getElementsByTagName("input")[1].value !== "") {
      model = document.getElementsByTagName("input")[1].value;
    }

    if (document.getElementsByTagName("input")[2].value !== "") {
      serialNumber = document.getElementsByTagName("input")[2].value;
    }

    if (document.getElementsByTagName("input")[3].value !== "") {
      description = document.getElementsByTagName("input")[3].value;
    }
    this.liftService.editLift(this.domain_id, this.floorIds, brand, model, serialNumber, description)
      .then(
        (result: any) => {
          this.showSuccess = true;
          setTimeout(() => {
            window.location.href = "/lift";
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
