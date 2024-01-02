import { Component } from "@angular/core";
import { CommonModule } from "@angular/common";
import { RouterLink } from "@angular/router";
import { LiftService } from "../../service/lift-service.service";
import { Lift } from "../../model/lift";

@Component({
  selector: "app-lift",
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
      <nav>
          <a [routerLink]="['/homeCampus']">
              <i class="fa fa-home" aria-hidden="true"></i> Home
          </a>
          <!-- <a href="#about">About Us</a> -->
          <img src="../../../assets/isepinho.png" alt="ISEP" class="isep">
      </nav>
      <div class="card-container">
          <div *ngFor="let lift of liftList" class="card">
              <div class="card-body">
                  <i class="fas fa-elevator"></i>
                  <h5 class="card-title">{{ lift.liftCode }}</h5>
                  <div class="details">
                      <p><strong>Building Code:</strong> {{ lift.buildingCode }}</p>
                      <p><strong>Floors:</strong> {{ lift.floorIds.join(', ') }}</p>
                      <p *ngIf="lift.brand"><strong>Brand:</strong> {{ lift.brand }}</p>
                      <p *ngIf="lift.model"><strong>Model:</strong> {{ lift.model }}</p>
                      <p *ngIf="lift.serialNumber"><strong>Serial Number:</strong> {{ lift.serialNumber }}</p>
                      <p *ngIf="lift.description"><strong>Description:</strong> {{ lift.description }}</p>
                  </div>
                  <a [routerLink]="['/listLiftsFloorsToEdit', {domain_id: lift.domain_id,buildingCode: lift.buildingCode}]"
                     data-item="editLift">
                      <button class="btn btn-primary">
                          <i class="fas fa-pencil"></i> Edit
                      </button>
                  </a>
              </div>
          </div>
          <div class="card">
              <a [routerLink]="['/listLiftsBuildings']" data-item="listLiftsBuildings">
                  <div class="createIcon">
                      <i class="fa fa-plus"></i>
                  </div>
              </a>
          </div>
      </div>
  `,
  styleUrls: ["./lift.component.css"]

})

export class LiftComponent {
  liftList: Lift[] = [];

  constructor(private liftService: LiftService) {
    this.listLifts();
  }

  listLifts() {
    this.liftService.listLifts()
      .then((liftList: any) => {
        this.liftList = liftList;
      })
      .catch((err: any) => {
        console.error(err);
      });
  }
}
