import {Component, inject} from '@angular/core';
import { CommonModule } from '@angular/common';
import {ActivatedRoute, RouterLink} from '@angular/router';
import {FloorService} from "../service/floor-service.service";


@Component({
  selector: 'app-floor-list',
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
      <div *ngFor="let floor of floorList" class="card" [class.selected]="isCardSelected(floor)"
           (click)="toggleSelection(floor)">
        <div class="card-body">
          <i class="fas fa-table-cells"></i>
          <h5 class="card-title">{{ floor.buildingCode + floor.floorNumber }}</h5>
          <div class="details">
            <p><strong>Building Code: </strong>{{ floor.buildingCode }}</p>
            <p><strong>Floor Number: </strong>{{ floor.floorNumber }}</p>
            <p><strong>Length:</strong> {{ floor.length }}</p>
            <p><strong>Width:</strong> {{ floor.width }}</p>
            <p *ngIf="floor.description"><strong>Description:</strong> {{ floor.description }}</p>
          </div>
        </div>
      </div>
      <button [routerLink]="['/liftEdit', { floorList: selectedFloors , domain_id: domain_id}]" class="submit-button" [disabled]="isSubmitDisabled()">Submit</button>
    </div>
  `,
  styleUrls: ["./listLiftsFloors.component.css"]

})

export class ListLiftFloorsToEditComponent{
  floorList: any[] = [];
  floorService : FloorService = inject(FloorService);
  route : ActivatedRoute = inject(ActivatedRoute);
  buildingCode: string | null = this.route.snapshot.paramMap.get('buildingCode');
  domain_id : string | null = this.route.snapshot.paramMap.get('domain_id');
  selectedFloors: any[] = [];

  constructor(){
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

  toggleSelection(floor: any) {
    const index = this.selectedFloors.indexOf(floor);
    if (index > -1) {
      // Already selected, remove selection
      this.selectedFloors.splice(index, 1);
      return;
    }
    if(!this.selectedFloors.includes(floor.domain_id.toString())){
      this.selectedFloors.push(floor.domain_id.toString());
    }

  }

  isCardSelected(floor: any): boolean {
    return this.selectedFloors.includes(floor);
  }

  isSubmitDisabled(): boolean {
    return this.selectedFloors.length < 2;
  }

}



