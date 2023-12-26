import {Component, inject} from '@angular/core';
import { CommonModule } from '@angular/common';
import {ActivatedRoute, RouterLink} from '@angular/router';
import {FloorService} from "../../service/floor-service.service";
import { Floor } from "../../model/floor";


@Component({
  selector: 'app-floor-list-of-building-for-loading-map',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
      <nav>
          <a [routerLink]="['/home']">
              <i class="fa fa-home" aria-hidden="true"></i> Home
          </a>
          <!-- <a href="#about">About Us</a> -->
          <img src="../../../../assets/isepinho.png" alt="ISEP" class="isep">
      </nav>
      <div class="card-container">
          <div *ngFor="let floor of floorList" class="card">
              <div class="card-body">
                  <i class="fas fa-building"></i>
                  <h5 class="card-title">{{ floor.buildingCode + floor.floorNumber }}</h5>
                  <div class="details">
                      <p><strong>Building Code: </strong>{{ floor.buildingCode }}</p>
                      <p><strong>Floor Number: </strong>{{ floor.floorNumber }}</p>
                      <p><strong>Length:</strong> {{ floor.length }}</p>
                      <p><strong>Width:</strong> {{ floor.width }}</p>
                      <p *ngIf="floor.description"><strong>Description:</strong> {{ floor.description }}</p>
                  </div>

                  <button class="submit-button" (click)="select(floor.domain_id)" >Select
                  </button>

                  <!-- <a [routerLink]="['/loadMap', floor.domain_id]">
                      <button class="btn btn-primary">
                          <i class="fas fa-check"></i> Choose
                      </button>
                  </a> -->
              </div>
          </div>
      </div>
  `,
  styleUrls: ["taskRequisition.component.css"]

})

export class ListFloorsForRequisitionComponent {
  floorList: Floor[] = [];
  floorService : FloorService = inject(FloorService);
  route : ActivatedRoute = inject(ActivatedRoute);
  buildingCode = this.route.snapshot.paramMap.get('buildingCode') ?? "";
  roomPickUpId = this.route.snapshot.paramMap.get('roomNumberA') ?? "";
  roomDeliveryId = this.route.snapshot.paramMap.get('roomNumberB') ?? "";
  taskType = this.route.snapshot.paramMap.get('taskType') ?? "";

  constructor(){
    this.listFloors(this.buildingCode);
  }

  listFloors(buildingCode: string) {
    console.log(buildingCode)
    console.log(this.roomPickUpId)
    console.log(this.roomDeliveryId)
    this.floorService.listFloorsOfABuilding(buildingCode)
      .then((floorList: any) => {
        this.floorList = floorList;
      }).catch((err: any) => {
      console.log(err);
    });
  }

  select(floorId : number){
    window.location.href = "/selectTwoRoomsForRequisitions/" + floorId  + "/" + this.taskType //this.roomPickUpId + "/" + this.roomDeliveryId + "/"
  }

}
