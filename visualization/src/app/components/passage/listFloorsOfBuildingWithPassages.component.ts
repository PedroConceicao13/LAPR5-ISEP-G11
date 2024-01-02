import { Component } from "@angular/core";
import { CommonModule } from "@angular/common";
import { ActivatedRoute, RouterLink } from "@angular/router";
import { HousingLocationComponent } from "../housing-location/housing-location.component";
import { PassageService } from "../../service/passage-service.service";
import { Floor } from "../../model/floor";

@Component({
  selector: "app-list-floors-of-building-with-passages",
  standalone: true,
  imports: [CommonModule, RouterLink, HousingLocationComponent],
  template: `
      <nav>
          <a [routerLink]="['/homeCampus']">
              <i class="fa fa-home" aria-hidden="true"></i> Home
          </a>
          <!-- <a href="#about">About Us</a> -->
          <img src="../../../assets/isepinho.png" alt="ISEP" class="isep">
      </nav>
      <div class="card-container">
          <div *ngFor="let floor of floorList" class="card">
              <div class="card-body">
                  <i class="fas fa-table-cells"></i>
                  <h5 class="card-title">{{ floor.buildingCode + floor.floorNumber }}</h5>
                  <p><strong>Floor Number:</strong> {{ floor.floorNumber }}</p>
                  <p><strong>Building Code:</strong> {{ floor.buildingCode }}</p>
                  <p><strong>Description:</strong> {{ floor.description }}</p>
                  <p><strong>Passages:</strong></p>
                  <ul>
                      <li *ngFor="let passage of floor.passages">
                          {{ passage.buildingCodeA + passage.floorNumberA }}
                          to {{ passage.buildingCodeB + passage.floorNumberB }}
                      </li>
                  </ul>
              </div>
          </div>
          <div class="information-text" [ngClass]="{'show': showInformation}">
              <p>There is no floors with passages on this building!</p>
          </div>
      </div>
  `,
  styleUrls: ["/passage.component.scss"]
})

export class ListFloorsOfBuildingWithPassagesComponent {
  showInformation: boolean = false;
  floorList: Floor[] = [];
  route: ActivatedRoute;
  buildingCode: string;


  constructor(private passageService: PassageService, route: ActivatedRoute) {
    this.route = route;
    this.buildingCode = this.route.snapshot.paramMap.get("buildingCode") ?? "";
    this.listFloorsOfBuildingWithPassages(this.buildingCode);
  }

  listFloorsOfBuildingWithPassages(buildingCode: string) {
    this.passageService.listFloorsOfBuildingWithPassages(buildingCode)
      .then((floorList: any) => {
        console.log(floorList);
        this.floorList = floorList;
        if (floorList == null || floorList.length === 0) this.showInformation = true;
      }).catch((err: any) => {
      this.showInformation = true;
      console.error(err);
    });
  }
}
