import {Component, inject} from '@angular/core';
import { CommonModule } from '@angular/common';
import {RouterLink} from '@angular/router';
import { BuildingService } from "../service/building-service.service";
import {data} from "autoprefixer";

@Component({
  selector: 'app-building-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <nav>
      <a [routerLink]="['/home']">
        <i class="fa fa-home" aria-hidden="true"></i> Home
      </a>
      <!-- <a href="#about">About Us</a> -->
      <a [routerLink]="['/chooseMinAndMaxFloors']" data-item="chooseMinAndMax">
        <i class="fa fa-building" aria-hidden="true"></i> List Buildings with Min and Max Floors
      </a>
      <img src="assets/isepinho.png" alt="ISEP" class="isep">
      <div class="logout">
        <a [routerLink]="['/']">
          <i class="fa fa-sign-out" aria-hidden="true"></i> Logout
        </a>
      </div>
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
          <a [routerLink]="['/buildingEdit', building.buildingCode]" [attr.data-cy]="'edit-building-' + building.buildingCode">
            <button class="btn btn-primary">
              <i class="fas fa-pencil"></i> Edit
            </button>
          </a>
        </div>
      </div>
      <div class="card">
          <a [routerLink]="['/buildingCreate']" data-item="Create">
            <div class="createIcon">
              <i class="fa fa-plus"></i>
            </div>
          </a>
      </div>
    </div>


  `,
  styleUrls: ["../Passage/passage.component.scss"]

})

export class BuildingComponent{
  buildingList: any[] = [];
  filteredBuildingList: any[] = [];

  constructor(private buildingService: BuildingService){
    this.listBuildings();
  }

  listBuildings() {
    this.buildingService.listBuildings()
      .then((buildingList: any) => {
        this.buildingList = buildingList;
      })
      .catch((err: any) => {
        console.error(err);
      });
  }

  /* filterResults(text: string) {
    if (!text) {
      this.filteredBuildingList = this.buildingList;
    }

    this.filteredBuildingList = this.buildingList.filter(
      building => building?.name.toLowerCase().includes(text.toLowerCase())
    );
  } */
}
