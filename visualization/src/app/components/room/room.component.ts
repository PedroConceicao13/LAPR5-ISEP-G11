import { Component } from "@angular/core";
import { CommonModule } from "@angular/common";
import { RouterLink } from "@angular/router";
import { RoomService } from "../../service/room-service.service";
import { Room } from "../../model/room";

@Component({
  selector: "app-room-list",
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
      <nav>
          <a [routerLink]="['/homeCampus']">
              <i class="fa fa-home" aria-hidden="true"></i> Home
          </a>
          <!-- <a href="#about">About Us</a> -->
          <div class="list-rooms">
              <a [routerLink]="['/listBuildingToListFloorsForRoom']">
                  <i class="fa fa-door" aria-hidden="true"></i> List Rooms by Floors
              </a>
          </div>
          <img src="../../../assets/isepinho.png" alt="ISEP" class="isep">
          <div class="logout">
              <a [routerLink]="['/']">
                  <i class="fa fa-sign-out" aria-hidden="true"></i> Logout
              </a>
          </div>
      </nav>
      <div class="card-container">
          <div *ngFor="let room of roomList" class="card">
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
          <div class="card">
              <a [routerLink]="['/listBuildingToListFloorsForRoom']" data-item="Create">
                  <div class="createIcon">
                      <i class="fa fa-plus"></i>
                  </div>
              </a>
          </div>
      </div>
  `,
  styleUrls: ["../building/buildingList.component.css"]

})

export class RoomComponent {
  roomList: Room[] = [];

  constructor(private roomService: RoomService) {
    this.listRooms();
  }

  listRooms() {
    this.roomService.listRooms()
      .then((roomList: any) => {
        this.roomList = roomList;
      })
      .catch((err: any) => {
        console.error(err);
      });
  }
}
