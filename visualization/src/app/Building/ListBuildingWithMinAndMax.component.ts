import {Component, inject} from '@angular/core';
import { CommonModule } from '@angular/common';
import {ActivatedRoute, RouterLink} from '@angular/router';
import {HousingLocationComponent} from "../housing-location/housing-location.component";
import {HousingLocation} from "../houselocation";
import {HousingService} from "../housing.service";
import routes from "../routes";
import { BuildingService } from "../service/building-service.service";

@Component({
  selector: 'app-list-building-with-min-and-max',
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
    <div class="card-container">
      <div *ngFor="let building of buildingList" class="card">
        <div class="card-body">
          <i class="fas fa-building"></i>
          <h5 class="card-title">{{ building.buildingCode }}</h5>
          <div class="details">
            <p *ngIf="building.name"><strong>Name:</strong> {{ building.name }}</p>
            <p><strong>Max Length:</strong> {{ building.maxLength }}</p>
            <p><strong>Max Width:</strong> {{ building.maxWidth }}</p>
            <p *ngIf="building.description"><strong>Description:</strong> {{ building.description }}</p>
          </div>
        </div>
      </div>
    </div>
  `,
  styleUrls: ["../Passage/passage.component.scss","./buildingList.component.css"]

})

export class ListBuildingWithMinAndMaxComponent{
  buildingList: any[] = [];
  route: ActivatedRoute = inject(ActivatedRoute);
  min: number = 0;
  max: number = 0;

  constructor(private buildingService: BuildingService){
    this.route.params.subscribe(params => {
      this.min = params['min'];
    });
    this.route.params.subscribe(params => {
      this.max = params['max'];
    });
    this.listBuildingsWithMaxAndMinFloors();
  }

  listBuildingsWithMaxAndMinFloors() {
    this.buildingService.listBuildingsWithMaxAndMinFloors(this.min, this.max)
      .then((buildingList: any) => {
        this.buildingList = buildingList;
      })
      .catch((err: any) => {
        console.error(err);
      });
  }
}
