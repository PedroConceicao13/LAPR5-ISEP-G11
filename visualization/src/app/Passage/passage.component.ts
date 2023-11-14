import { Component } from "@angular/core";
import { CommonModule } from "@angular/common";
import { RouterLink } from "@angular/router";
import { PassageService } from "../service/passage-service.service";

@Component({
  selector: "app-building",
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <nav>
      <a [routerLink]="['/home']">
        <i class="fa fa-home" aria-hidden="true"></i> Home
      </a>
      <a href="#about">About Us</a>
      <!--      <a [routerLink]="['/listBuildings']">-->
      <!--        <i class="fa fa-building" aria-hidden="true"></i> List Buildings-->
      <!--      </a>-->
      <img src="assets/isepinho.png" alt="ISEP" class="isep">
    </nav>
    <div class="card-container">
      <div *ngFor="let passage of passageList" class="card">
        <h5 class="card-title">Passage</h5>
        <div class="details">
          <p *ngIf="passage.buildingCodeA"><strong>Building A:</strong> {{ passage.buildingCodeA }}</p>
          <p *ngIf="passage.floorNumberA"><strong>Floor A:</strong> {{ passage.floorNumberA }}</p>
          <p *ngIf="passage.buildingCodeB"><strong>Building B:</strong> {{ passage.buildingCodeB }}</p>
          <p *ngIf="passage.floorNumberB"><strong>Floor B:</strong> {{ passage.floorNumberB }}</p>
        </div>

        <a [routerLink]="['/passageEdit', passage.buildingCode]">
          <button class="btn btn-primary">
            <i class="fas fa-pencil"></i> Edit
          </button>
        </a>

      </div>
      <div class="card">
        <a [routerLink]="['/passageCreate']" data-item="Create">
          <div class="createIcon">
            <i class="fa fa-plus"></i>
          </div>
        </a>
      </div>
    </div>
  `,
  styleUrls: ["./passage.component.css"]

})

export class PassageComponent {
  passageList: any[] = [];

  constructor(private passageService: PassageService) {
    this.listPassages();
  }

  listPassages() {
    this.passageService.listPassages()
      .then((passageList: any) => {
        this.passageList = passageList;
      }).catch((err: any) => {
      console.log(err);
    });
  }
}
