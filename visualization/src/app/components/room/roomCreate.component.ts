import { Component } from "@angular/core";
import { CommonModule } from "@angular/common";
import { ActivatedRoute, Router, RouterLink } from "@angular/router";
import { RoomService } from "../../service/room-service.service";

@Component({
  selector: "app-building-create",
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
      <nav>
          <a [routerLink]="['/homeCampus']">
              <i class="fa fa-home" aria-hidden="true"></i> Home
          </a>
          <!-- <a href="#about">About Us</a> -->
          <img src="../../../assets/isepinho.png" alt="ISEP" class="isep">
      </nav>
      <section>
      </section>
      <div class="background">
          <div class="shape"></div>
          <div class="shape"></div>
      </div>

      <div class="form" onclick="onclick">
          <h2>Create a new Room</h2>
          <h3>Insert your data</h3>

          <div class="form-row">
              <div class="input-field">
                  <label for="roomNumber">Room Number</label>
                  <input data-cy="roomNumber" type="text" placeholder="Room Number" id="roomNumber">
              </div>

              <div class="room-field">
                  <label for="roomCategory">Room Category</label>
                  <select data-cy="roomCategory" id="roomCategory">
                      <option value="">Select a Category</option>
                      <option value="Office">Office</option>
                      <option value="Amphitheater">Amphitheater</option>
                      <option value="Laboratory">Laboratory</option>
                      <option value="Classroom">Classroom</option>
                      <option value="Other">Other</option>
                  </select>
              </div>
          </div>

          <div class="form-row">
              <div class="input-field">
                  <label for="length">Length</label>
                  <input data-cy="length" type="text" placeholder="Length" id="length">
              </div>

              <div class="input-field">
                  <label for="width">Width</label>
                  <input data-cy="width" type="text" placeholder="Width" id="width">
              </div>
          </div>

          <div class="form-row">
              <div class="description-field">
                  <label for="description">Description</label>
                  <textarea data-cy="description" placeholder="Description" id="description"></textarea>
              </div>
          </div>
          <div class="error-box" [ngClass]="{'show': showError}">
              <p>{{ errorText }}</p>
          </div>
          <div class="success-box" [ngClass]="{'show': showSuccess}">
              <p>Room created successfully!</p>
          </div>
          <button data-cy="create-button" class="submit-button" type="button" (click)="createRoom()">Submit</button>
      </div>
  `,
  styleUrls: ["roomCreate.component.css"]

})

export class RoomCreateComponent {
  roomService: RoomService;
  route: ActivatedRoute;
  floorId: string | null = "";
  showError: boolean = false;
  errorText: string = "Error! Something went wrong!";
  showSuccess: boolean = false;
  router: Router;


  constructor(roomService: RoomService, route: ActivatedRoute, router: Router) {
    this.router = router;
    this.roomService = roomService;
    this.route = route;
    this.floorId = this.route.snapshot.paramMap.get("domain_id");

  }

  createRoom() {

    const roomNumber = document.getElementsByTagName("input")[0].value;
    const roomCategory = document.getElementsByTagName("select")[0].value;
    const length = Number(document.getElementsByTagName("input")[1].value);
    const width = Number(document.getElementsByTagName("input")[2].value);
    const description = document.getElementsByTagName("textarea")[0].value;

    if (roomNumber === "" || roomCategory === "" || isNaN(length) || isNaN(width)) {
      this.showErrorMessage("Please fill in all mandatory fields");
      return;
    }

    this.roomService.createRoom(roomNumber, this.floorId, roomCategory, length, width, description).then(() => {
      this.showSuccess = true;
      setTimeout(() => {
        this.router.navigate(["/room"]);
      }, 3000);
    }).catch(error => {
      this.showErrorMessage(error);
    });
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
