import { Component } from "@angular/core";
import { CommonModule } from "@angular/common";
import { ActivatedRoute, RouterLink } from "@angular/router";
import { HousingLocationComponent } from "../housing-location/housing-location.component";
import { PassageService } from "../../service/passage-service.service";
import { Passage } from "../../model/passage";

@Component({
  selector: "app-passage-list-from-building",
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
          <div *ngFor="let passage of passageList" class="card">
              <div class="card-body">
                  <h5 class="card-title">Passage</h5>
                  <div class="details">
                      <p><strong>Building A:</strong> {{ passage.buildingCodeA }}</p>
                      <p><strong>Floor A:</strong> {{ passage.floorNumberA }}</p>
                      <p><strong>Building B:</strong> {{ passage.buildingCodeB }}</p>
                      <p><strong>Floor B:</strong> {{ passage.floorNumberB }}</p>
                  </div>
              </div>
          </div>
          <div class="information-text" [ngClass]="{'show': showInformation}">
              <p>There are no Passages between this Buildings!</p>
          </div>
      </div>
  `,
  styleUrls: ["./passage.component.scss"]

})

export class PassageListComponent {
  showInformation: boolean = false;
  passageList: Passage[] = [];
  route: ActivatedRoute;
  passageService: PassageService;
  buildingCodeA: string;
  buildingCodeB: string;

  constructor(passageService: PassageService, route: ActivatedRoute) {
    this.passageService = passageService;
    this.route = route;
    this.buildingCodeA = this.route.snapshot.paramMap.get("buildingCodeA") ?? "";
    this.buildingCodeB = this.route.snapshot.paramMap.get("buildingCodeB") ?? "";
    this.listPassages(this.buildingCodeA, this.buildingCodeB);
  }

  listPassages(buildingCodeA: string, buildingCodeB: string) {
    this.passageService.listPassagesFromBuilding(buildingCodeA, buildingCodeB)
      .then((passageList: any) => {
        this.passageList = passageList;
        if (passageList == null || passageList.length === 0) this.showInformation = true;
      }).catch((err: any) => {
      this.showInformation = true;
      console.error(err);
    });
  }
}
