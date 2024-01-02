import { Component } from "@angular/core";
import { CommonModule } from "@angular/common";
import { RouterLink } from "@angular/router";
import { PassageService } from "../../service/passage-service.service";
import { Passage } from "../../model/passage";

@Component({
  selector: "app-passage",
  standalone: true,
  imports: [CommonModule, RouterLink],
  styleUrls: ["./passage.component.scss"],
  template: `
      <nav>
          <a [routerLink]="['/homeCampus']">
              <i class="fa fa-home" aria-hidden="true"></i> Home
          </a>
          <!-- <a href="#about">About Us</a> -->
          <a [routerLink]="['/passageSelectBuildings']" data-item="listPassages">List Passages of Building</a>
          <a [routerLink]="['/listBuildingsToSelect']" data-item="listFloorsOfBuildingsWithPassages">
              <i class="fa fa-table-cells" aria-hidden="true"></i> List floors of building with passages</a>
          <img src="../../../assets/isepinho.png" alt="ISEP" class="isep">
      </nav>
      <div class="card-container">
          <div *ngFor="let passage of passageSelect" class="card"
               [attr.data-cy]="passage.buildingCodeA + passage.floorNumberA + passage.buildingCodeB + passage.floorNumberB">
              <div class="card-body">
                  <h5 class="card-title">Passage</h5>
                  <div class="details">
                      <p><strong>Building A:</strong> {{ passage.buildingCodeA }}</p>
                      <p><strong>Floor A:</strong> {{ passage.floorNumberA }}</p>
                      <p><strong>Building B:</strong> {{ passage.buildingCodeB }}</p>
                      <p><strong>Floor B:</strong> {{ passage.floorNumberB }}</p>
                  </div>
              </div>
              <a [routerLink]="['/passageEdit', passage.passageId]" data-item="passageEdit">
                  <button class="btn btn-primary">
                      <i class="fas fa-pencil"></i> Edit
                  </button>
              </a>
          </div>
          <div class="card">
              <a [routerLink]="['/passageCreate']" data-item="passageCreate">
                  <div class="createIcon">
                      <i class="fa fa-plus"></i>
                  </div>
              </a>
          </div>
      </div>
  `
})

export class PassageComponent {
  passageSelect: Passage[] = [];

  constructor(private passageService: PassageService) {
    this.listPassages();
  }

  listPassages() {
    this.passageService.listPassages()
      .then((passageList: any) => {
        this.passageSelect = passageList;
      }).catch((err: any) => {
      console.log(err);
    });
  }
}
