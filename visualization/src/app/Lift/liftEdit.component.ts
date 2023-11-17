import {Component, inject, OnInit} from '@angular/core';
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
        <label for="floors">Floors</label>
        <select id="floors" [(ngModel)]="selectedFloor">
          <option value="">Floors</option>
          <option *ngFor="let floor of floorList" [value]="floor.domain_id">{{ floor.buildingCode + floor.floorNumber}}</option>
        </select>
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

export class LiftEditComponent implements OnInit{
  liftService: LiftService = inject(LiftService);
  route: ActivatedRoute = inject(ActivatedRoute);
  floorService: FloorService = inject(FloorService);
  domain_id: string | null = "";
  selectedFloor: any[] = [];
  floorList: any[] = [];
  // Error box variables
  showError: boolean = false;
  errorText: string = "Error: Something went wrong!";
  // Success box variables
  showSuccess: boolean = false;


  constructor() {
    this.domain_id = this.route.snapshot.paramMap.get('domain_id');
  }

  ngOnInit() {
    this.listLiftFloors(this.domain_id);
  }

  listLiftFloors(domain_id: string | null) {
    this.liftService.listLiftFloors(domain_id)
        .then((floorList: any) => {
          console.log(floorList)
          this.floorList = floorList;
          this.selectedFloor = floorList;
        }).catch((err: any) => {
      console.log(err);
    })
  }
  editLift() {
    let brand = "";
    let model = "";
    let serialNumber = "";
    let description = "";
    let selectedFloor = document.getElementsByTagName("select")[0].value;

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

    if(selectedFloor.length < 2){
        this.showErrorMessage("The lift must have at least 2 floors!");
        return;
    }
    this.liftService.editLift(this.domain_id, this.selectedFloor ,brand, model, serialNumber, description)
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
