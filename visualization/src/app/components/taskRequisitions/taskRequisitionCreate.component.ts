import { Component } from "@angular/core";

import { ActivatedRoute, Router, RouterLink } from "@angular/router";
import { TaskRequisitionService } from "../../service/taskRequisition-service.service";
import { CommonModule, NgClass } from "@angular/common";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { AuthService } from "@auth0/auth0-angular";
import { UserService } from "../../service/user-service.service";

@Component({
  selector: "app-task-requisition-create",
  standalone: true,
  template: `
      <nav>
          <a [routerLink]="['/homeFleet']">
              <i class="fa fa-home" aria-hidden="true"></i> Home
          </a>
          <!-- <a href="#about">About Us</a> -->
          <img src="../../../assets/isepinho.png" alt="ISEP" class="isep">
          <div class="logout">
              <a [routerLink]="['/']">
                  <i class="fa fa-sign-out" aria-hidden="true"></i> Logout
              </a>
          </div>
      </nav>
      <div class="form">

          <!-- Fields for Surveillance -->
          <div *ngIf=" taskType === 'Surveillance'" class="surveillence">
              <h2>Surveillance Task Requisition</h2>
              <h3>Please fill the info</h3>
              <div class="form-row">
                  <!-- <div class="input-field">
                      <label for="roomPickUpId">Room Pick Up Id</label>
                      <input data-cy="roomPickUpId" type="text" placeholder="Room Pick Up Id" id="roomPickUpId">
                  </div> -->

                  <!-- <div class="input-field">
                      <label for="roomDeliveryId">Room Delivery Id</label>
                      <input data-cy="roomDeliveryId" type="text" placeholder="Room Delivery Id" id="roomDeliveryId">
                  </div> -->
              </div>

              <div class="form-row">
                  <div class="input-field">
                      <label for="phoneNumber">Emergency Number</label>
                      <input data-cy="phoneNumber" type="text" placeholder="Emergency Number" id="phoneNumber">
                  </div>
              </div>

              <div class="form-row">
                  <div class="input-field">
                      <label for="description">Description</label>
                      <input data-cy="description" type="text" placeholder="Description" id="description">
                  </div>
              </div>

              <!-- <div class="form-row">
                  <div class="input-field">
                      <label for="floorId">Floor Id</label>
                      <input data-cy="floorId" type="text" placeholder="Floor Id" id="floorId">
                  </div>
              </div> -->

          </div>

          <!-- Fields for Pickup Delivery -->
          <div *ngIf="taskType === 'PickUpDelivery'" class="pickup-delivery">
              <h2>PickUpDelivery Task Requisition</h2>
              <h3>Please fill the info</h3>
              <div class="form-row">
                  <div class="input-field">
                      <label for="senderName">Sender Name</label>
                      <input data-cy="senderName" type="text" placeholder="Sender Name" id="senderName">
                  </div>

                  <div class="input-field">
                      <label for="receiverName">Receiver Name</label>
                      <input data-cy="receiverName" type="text" placeholder="Receiver Name" id="receiverName">
                  </div>
              </div>

              <div class="form-row">
                  <div class="input-field">
                      <label for="senderContact">Sender Contact</label>
                      <input data-cy="senderContact" type="text" placeholder="Sender Contact" id="senderContact">
                  </div>

                  <div class="input-field">
                      <label for="receiverContact">Receiver Contact</label>
                      <input data-cy="receiverContact" type="text" placeholder="Receiver Contact"
                             id="receiverContact">
                  </div>
              </div>

              <div class="form-row">
                  <!-- <div class="input-field">
                      <label for="roomPickUpId">Room Pick Up Id</label>
                      <input data-cy="roomPickUpId" type="text" placeholder="Room Pick Up Id" id="roomPickUpId">
                  </div> -->

                  <!-- <div class="input-field">
                      <label for="roomDeliveryId">Room Delivery Id</label>
                      <input data-cy="roomDeliveryId" type="text" placeholder="Room Delivery Id"
                             id="roomDeliveryId">
                  </div> -->
              </div>

              <div class="form-row">
                  <div class="input-field">
                      <label for="confirmationCode">Confirmation Code</label>
                      <input data-cy="confirmationCode" type="text" placeholder="Confirmation Code"
                             id="confirmationCode">
                  </div>
              </div>

              <div class="form-row">
                  <div class="input-field">
                      <label for="description">Description</label>
                      <input data-cy="description" type="text" placeholder="Description" id="description">
                  </div>
              </div>
          </div>

          <button data-cy="create-button" class="submit-button" type="button" (click)="createTaskRequisition()">
              Submit
          </button>
      </div>
  `,
  imports: [
    RouterLink,
    CommonModule,
    FormsModule
  ],
  styleUrls: ["taskRequisitionCreate.component.css"]
})
export class TaskRequisitionCreateComponent {
  taskRequisitionService: TaskRequisitionService;
  userService: UserService;
  router: Router;
  taskType: string;
  route: ActivatedRoute;
  // Error box variables
  showError: boolean = false;
  errorText: string = "Error: Something went wrong!";
  // Success box variables
  showSuccess: boolean = false;
  // Room Numbers
  roomPickUpId: string
  roomDeliveryId: string
  floorId: string

  constructor(taskRequisitionService: TaskRequisitionService, userService: UserService, router: Router, route: ActivatedRoute) {
    this.router = router;
    this.taskRequisitionService = taskRequisitionService;
    this.userService = userService;
    this.route = route;
    this.roomPickUpId = this.route.snapshot.paramMap.get('roomNumberA') ?? "";
    this.roomDeliveryId = this.route.snapshot.paramMap.get('roomNumberB') ?? "";
    this.floorId = this.route.snapshot.paramMap.get("domain_id") ?? "";
    this.taskType = this.route.snapshot.paramMap.get('taskType') ?? "";
  }

  createTaskRequisition() {


    if (this.taskType === "PickUpDelivery") {

      this.userService.profile().then(userProfile => {

        const senderName = (document.getElementById("senderName") as HTMLInputElement).value;
        const receiverName = (document.getElementById("receiverName") as HTMLInputElement).value;
        const senderContact = (document.getElementById("senderContact") as HTMLInputElement).value;
        const receiverContact = (document.getElementById("receiverContact") as HTMLInputElement).value;
        //const roomPickUpId = (document.getElementById("roomPickUpId") as HTMLInputElement).value;
        //const roomDeliveryId = (document.getElementById("roomDeliveryId") as HTMLInputElement).value;
        const confirmationCode = (document.getElementById("confirmationCode") as HTMLInputElement).value;
        const description = (document.getElementById("description") as HTMLInputElement).value;

        const userEmail = userProfile.email;
        console.log(userEmail); // This will log the email to the console
        console.log(this.roomPickUpId)
        console.log(this.roomDeliveryId)
        console.log(this.floorId)
        this.taskRequisitionService.createPickUpDeliveryTaskRequisition(description, this.taskType, senderName, receiverName, senderContact,
          receiverContact, confirmationCode, userEmail, this.roomPickUpId, this.roomDeliveryId).then(() => {
          alert("Task Requisition created successfully!");
          this.router.navigate(["/taskRequisitions"]);
        })
          .catch(error => {
            alert("Error! Something went wrong: " + error);
          });
      }).catch(error => {
        console.error("Error getting user profile: ", error);
      });

      /*this.taskRequisitionService.createPickUpDeliveryTaskRequisition(description, this.taskType, senderName, receiverName, senderContact,
        receiverContact, confirmationCode, userEmail, roomPickUpId, roomDeliveryId).then(() => {
          alert("Task Requisition created successfully!");
          this.router.navigate(["/taskRequisitions"]);
        })
        .catch(error => {
          alert("Error! Something went wrong: " + error);
        });*/
    } else if (this.taskType === "Surveillance") {

      this.userService.profile().then(userProfile => {

        //const roomPickUpId = (document.getElementById("roomPickUpId") as HTMLInputElement).value;
        //const roomDeliveryId = (document.getElementById("roomDeliveryId") as HTMLInputElement).value;
        const phoneNumber = (document.getElementById("phoneNumber") as HTMLInputElement).value;
        const description = (document.getElementById("description") as HTMLInputElement).value;
        //const floorId = (document.getElementById("floorId") as HTMLInputElement).value;


        const userEmail = userProfile.email;
        console.log(userEmail); // This will log the email to the console
        console.log(this.roomPickUpId)
        console.log(this.roomDeliveryId)
        console.log(this.floorId)

        this.taskRequisitionService.createSurveillanceTaskRequisition(description, this.taskType, phoneNumber,
          this.floorId, userEmail, this.roomPickUpId, this.roomDeliveryId)
          .then(() => {
            alert("Surveillance Task Requisition created successfully!");
            this.router.navigate(["/taskRequisitions"]);
          })
          .catch(error => {
            this.showErrorMessage(error.message);
            alert("Error! Something went wrong: " + error);
          });

      }).catch(error => {
        console.error("Error getting user profile: ", error);
      });

      /*this.taskRequisitionService.createSurveillanceTaskRequisition(description, this.taskType, phoneNumber,
        floorId, userEmail, roomPickUpId, roomDeliveryId)
        .then(() => {
          alert("Surveillance Task Requisition created successfully!");
          this.router.navigate(["/taskRequisitions"]);
        })
        .catch(error => {
          this.showErrorMessage(error.message);
          alert("Error! Something went wrong: " + error);
        });*/
    } else {
      alert("Please select a task type");
    }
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
