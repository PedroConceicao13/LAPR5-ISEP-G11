import { Component, inject } from "@angular/core";
import { CommonModule } from "@angular/common";
import { ActivatedRoute, RouterLink } from "@angular/router";
import { HousingLocationComponent } from "../housing-location/housing-location.component";
import { PassageService } from "../service/passage-service.service";

@Component({
  selector: "app-passage-list-from-building",
  standalone: true,
  imports: [CommonModule, RouterLink, HousingLocationComponent],
  template: `
    <nav>
      <a [routerLink]="['/home']">
        <i class="fa fa-home" aria-hidden="true"></i> Home
      </a>
      <a href="#about">About Us</a>
      <img src="../../assets/isepinho.png" alt="ISEP" class="isep">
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
    </div>
  `,
  styleUrls: ["./passage.component.scss"]

})

export class PassageListComponent {
  passageList: any[] = [];
  route: ActivatedRoute = inject(ActivatedRoute);
  buildingCodeA: string | null = this.route.snapshot.paramMap.get('buildingCodeA');
  buildingCodeB: string | null = this.route.snapshot.paramMap.get('buildingCodeB');

  constructor(private passageService: PassageService) {
    this.listPassages(this.buildingCodeA, this.buildingCodeB);
  }

  listPassages(buildingCodeA: string | null, buildingCodeB: string | null) {
    this.passageService.listPassagesFromBuilding(buildingCodeA, buildingCodeB)
      .then((passageList: any) => {
        this.passageList = passageList;
      }).catch((err: any) => {
        console.error(err);
    });
  }
}
