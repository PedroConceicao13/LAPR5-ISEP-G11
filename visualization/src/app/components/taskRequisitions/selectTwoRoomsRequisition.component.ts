import { Component, inject } from "@angular/core";
import { CommonModule } from "@angular/common";
import { ActivatedRoute, Router, RouterLink } from "@angular/router";
import { HousingLocationComponent } from "../housing-location/housing-location.component";
import { RoomService } from "../../service/room-service.service";
import { Room } from "../../model/room";
import { FloorService } from "../../service/floor-service.service";

@Component({
  selector: "app-floor-list",
  standalone: true,
  imports: [CommonModule, RouterLink, HousingLocationComponent],
  template: `
    <nav>
      <a [routerLink]="['/homeTask']">
        <i class="fa fa-home" aria-hidden="true"></i> Home
      </a>
      <!-- <a href="#about">About Us</a> -->
      <img src="../../../assets/isepinho.png" alt="ISEP" class="isep">
    </nav>
    <div class="card-container">
      <h2>Select two rooms for the starting and final position</h2>
      <div *ngFor="let room of roomList" class="card" [class.selected]="isCardSelected(room)"
           (click)="toggleSelection(room)" [attr.data-cy]="'room-' + room.roomNumber">>
        <div class="card-body">
          <i class="fas fa-table-cells-large"></i>
          <h5 class="card-title">{{ room.roomNumber }}</h5>
          <div class="details">
            <p><strong>Floor: </strong>{{ room.floorId }}</p>
            <p><strong>Length:</strong> {{ room.length }}</p>
            <p><strong>Width:</strong> {{ room.width }}</p>
            <p *ngIf="room.description"><strong>Description:</strong> {{ room.description }}</p>
          </div>
        </div>
      </div>
    </div>
    <div class="error-box" [ngClass]="{'show': showError}">
      <p>{{ errorText }}</p>
    </div>
    <button data-cy="select-button" class="dynamic-button" type="button" (click)="selectRooms()" [disabled]="isChooseDisabled()">Select
    </button>
  `,
  styleUrls: ["../../components/paths/selectTwoRooms.component.scss"]

})

export class SelectTwoRoomsRequisitionComponent {
  roomService: RoomService;
  floorService: FloorService;
  // Error box variables
  showError: boolean = false;
  errorText: string = "Error: Something went wrong!";

  route: ActivatedRoute;
  floorId: string | null = "";
  updatedFloorId: string | null = "";
  taskType: string | null = "";
  router: Router;

  // Selection
  selectedRooms: Room[] = [];

  roomList: Room[] = [];

  constructor(roomService: RoomService, route: ActivatedRoute, router: Router, floorService: FloorService){
    this.roomService = roomService;
    this.route = route;
    this.router = router;
    this.floorId = this.route.snapshot.paramMap.get("domain_id");
    this.taskType = this.route.snapshot.paramMap.get("taskType");
    this.floorService = floorService;
    this.listRooms();
  }

  listRooms() {
    this.roomService.listRooms()
      .then((roomList: any) => {
        if(this.taskType === "Surveillance") {
          this.floorService.listFloors().then((floorList: any) => {
            floorList.forEach((floor: any) => {
              if (floor.domain_id === this.floorId) {
                this.updatedFloorId = floor.buildingCode + floor.floorNumber.toString();
                this.roomList = roomList.filter((room: Room) => room.floorId === this.updatedFloorId);
              }
            })
          })
        }
        else {
          this.roomList = roomList;
        }
      })
      .catch((err: any) => {
        console.error(err);
      });
  }

  selectRooms() {
    if (this.selectedRooms.length === 2) {
      if (this.taskType === "Surveillance") {
        this.router.navigate(["/createTaskRequisitions/" + this.selectedRooms[0].roomNumber + "/" + this.selectedRooms[1].roomNumber +
        "/" + this.floorId + "/" + this.taskType]);
        /*window.location.href = "/createTaskRequisitions/" + this.selectedRooms[0].roomNumber + "/" + this.selectedRooms[1].roomNumber +
          "/" + this.floorId + "/" + this.taskType; */
      } else if (this.taskType === "PickUpDelivery") {
        this.router.navigate(["/createTaskRequisitions/" + this.selectedRooms[0].roomNumber + "/" + this.selectedRooms[1].roomNumber +
        "/" + this.taskType]);
        /* window.location.href = "/createTaskRequisitions/" + this.selectedRooms[0].roomNumber + "/" + this.selectedRooms[1].roomNumber +
          "/" + this.taskType; */
      }

    }
  }

  isChooseDisabled() {
    return this.selectedRooms.length !== 2;
  }

  toggleSelection(room: any) {
    const index = this.selectedRooms.indexOf(room);
    if (index > -1) {
      // Already selected, remove selection
      this.selectedRooms.splice(index, 1);
      return;
    }

    // if 2 floors are already selected
    if (this.selectedRooms.length == 2) {
      this.showErrorMessage("You can only select 2 floors at a time");
      return;
    }

    this.selectedRooms.push(room);
  }

  isCardSelected(room: any) {
    return this.selectedRooms.indexOf(room) > -1;
  }

  showErrorMessage(message: string) {
    this.errorText = message;
    this.showError = true;

    setTimeout(() => {
      this.hideError();
    }, 3000);
  }

  hideError() {
    this.showError = false;
  }
}
