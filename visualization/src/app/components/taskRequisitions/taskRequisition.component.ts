import { Component } from "@angular/core";
import { CommonModule } from "@angular/common";
import { Router, RouterLink } from "@angular/router";
import { RobotService } from "../../service/robot-service.service";
import { TaskRequisitionService } from "../../service/taskRequisition-service.service";
import { FormsModule } from "@angular/forms";


@Component({
  selector: "app-building-list",
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  template: `
      <nav>
          <a [routerLink]="['/homeFleet']">
              <i class="fa fa-home" aria-hidden="true"></i> Home
          </a>
          <a [routerLink]="['/requisitionsToBeApproved']">
              <i class="fa fa-table-cells" aria-hidden="true"></i> Requisitions To Approve
          </a>
          <div class="search-bar">
              <i class="fa fa-search" aria-hidden="true"></i>
              <input type="text" placeholder="Search..." [(ngModel)]="searchCriteria" (ngModelChange)="search()" />
          </div>
          <!-- <a href="#about">About Us</a> -->
          <img src="../../../assets/isepinho.png" alt="ISEP" class="isep">
          <div class="logout">
              <a [routerLink]="['/']">
                  <i class="fa fa-sign-out" aria-hidden="true"></i> Logout
              </a>
          </div>
      </nav>
      <div class="card-container">
          <div data-cy="requisition-card"
               *ngFor="let taskRequisition of searchResults.length ? searchResults : taskRequisitionList" class="card">
              <div class="card-body">
                  <i class="fas fa-check-square"></i>
                  <h5 class="card-title">{{ getTitle(taskRequisition) }}</h5>
                  <div class="details" *ngIf="taskRequisition.type === 'PickUpDelivery'">
                      <!-- Display PickUpDelivery details -->
                      <p><strong>TaskType: </strong> {{ taskRequisition.type }}</p>
                      <p><strong>SenderName: </strong> {{ taskRequisition.senderName }}</p>
                      <p><strong>ReceiverName: </strong> {{ taskRequisition.receiverName }}</p>
                      <p><strong>SenderContact: </strong> {{ taskRequisition.senderContact }}</p>
                      <p><strong>ReceiverContact: </strong> {{ taskRequisition.receiverContact }}</p>
                      <p><strong>RoomPickUpId: </strong> {{ taskRequisition.roomPickUpID }}</p>
                      <p><strong>RoomDeliveryId: </strong>{{ taskRequisition.roomDeliveryID }} </p>
                      <p><strong>ConfirmationCode:</strong> {{ taskRequisition.confirmationCode }}</p>
                      <p><strong>Description:</strong> {{ taskRequisition.description }}</p>
                      <p><strong>Id: </strong>{{ taskRequisition.Id }}</p>
                      <p data-cy="status"><strong>Status:</strong> {{ taskRequisition.status }}</p>
                  </div>
                  <div class="details" *ngIf="taskRequisition.type === 'Surveillance'">
                      <!-- Display Surveillance details -->
                      <p><strong>TaskType: </strong> {{ taskRequisition.type }}</p>
                      <p><strong>StartPosition: </strong> {{ taskRequisition.roomPickUpID }}</p>
                      <p><strong>EndPosition: </strong> {{ taskRequisition.roomDeliveryID }}</p>
                      <p><strong>EmergencyNumber: </strong> {{ taskRequisition.phoneNumber }}</p>
                      <p><strong>Status: </strong> {{ taskRequisition.status }}</p>
                  </div>
              </div>
          </div>
          <div class="card">
              <a [routerLink]="['/selectTaskTypeRequisitions']" data-item="Create">
                  <div class="createIcon">
                      <i class="fa fa-plus"></i>
                  </div>
              </a>
          </div>
      </div>

  `,
  styleUrls: ["taskRequisition.component.css"]
})

export class TaskRequisitionComponent {

  taskRequisitionList: any[] = [];
  searchCriteria: string = ""; // For the search bar input
  searchResults: any[] = []; // To store filtered results

  constructor(private taskRequisitionService: TaskRequisitionService, private router: Router) {
    this.listTaskRequisitions();
  }

  listTaskRequisitions() {
    this.taskRequisitionService.listTaskRequisitions()
      .then((taskRequisitionList: any) => {
        this.taskRequisitionList = taskRequisitionList;
        this.search();
      })
      .catch((err: any) => {
        console.error(err);
      });
  }

  getTitle(taskRequisition: any): string {
    if (taskRequisition.type === "PickUpDelivery") {
      return `${taskRequisition.type}-${taskRequisition.confirmationCode}`;
    } else if (taskRequisition.type === "Surveillance") {
      return `${taskRequisition.type}-${taskRequisition.roomPickUpID}-${taskRequisition.roomDeliveryID}`;
    } else {
      return "No Type";
    }
  }

  search() {
    const searchTerms = this.searchCriteria.toLowerCase().split(" ").filter(term => term.trim() !== "");

    this.searchResults = this.taskRequisitionList.filter(taskRequisition => {
      return searchTerms.every(term =>
          taskRequisition.status.toLowerCase().includes(term) ||
          taskRequisition.type.toLowerCase().includes(term) ||
          taskRequisition.userID.toLowerCase().includes(term)
      );
    });
  }
}
