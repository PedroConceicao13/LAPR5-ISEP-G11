import { Component } from "@angular/core";
import { CommonModule } from "@angular/common";
import { Router, RouterLink } from "@angular/router";
import { RobotService } from "../../service/robot-service.service";
import { TaskRequisitionService } from "../../service/taskRequisition-service.service";


@Component({
  selector: "app-building-list",
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
      <nav>
          <a [routerLink]="['/homeFleet']">
              <i class="fa fa-home" aria-hidden="true"></i> Home
          </a>
          <a [routerLink]="['/requisitionsToBeApproved']">
              <i class="fa fa-table-cells" aria-hidden="true"></i> Requisitions To Approve
          </a>
          <!-- <a href="#about">About Us</a> -->
          <img src="../../../assets/isepinho.png" alt="ISEP" class="isep">
          <div class="logout">
              <a [routerLink]="['/']">
                  <i class="fa fa-sign-out" aria-hidden="true"></i> Logout
              </a>
          </div>
      </nav>
      <div class="card-container">
          <div data-cy="requisition-card" *ngFor="let taskRequisition of taskRequisitionList" class="card">
              <!-- Just the Requisitions that have the status "Pending" -->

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
                      <p data-cy="status"><strong>Status:</strong> {{ taskRequisition.status }}</p>
                  </div>
                  <div class="details" *ngIf="taskRequisition.type === 'Surveillance'">
                      <!-- Display Surveillance details -->
                      <p><strong>TaskType: </strong> {{ taskRequisition.type }}</p>
                      <p><strong>StartPosition: </strong> {{ taskRequisition.roomPickUpID }}</p>
                      <p><strong>EndPosition: </strong> {{ taskRequisition.roomDeliveryID }}</p>
                      <p><strong>EmergencyNumber: </strong> {{ taskRequisition.phoneNumber }}</p>
                      <p data-cy="status"><strong>Status:</strong> {{ taskRequisition.status }}</p>
                  </div>
                  <div class="approval-buttons">
                      <button (click)="approveTask(taskRequisition)" class="approve-button">
                          <i class="fas fa-check"></i> Approve
                      </button>
                      <button (click)="declineTask(taskRequisition)" class="decline-button">
                          <i class="fas fa-times"></i> Decline
                      </button>
                  </div>
              </div>
          </div>
          <div class="error-box" [ngClass]="{'show': showError}">
              <p>{{ errorText }}</p>
          </div>
          <div class="success-box" [ngClass]="{'show': showSuccess}">
              <p>Task Request was updated with success!</p>
          </div>
      </div>

  `,
  styleUrls: ["taskRequisition.component.css"]
})

export class TaskRequisitionToBeApprovedComponent {

  taskRequisitionList: any[] = [];
  showError: boolean = false;
  errorText: string = "Error: Something went wrong!";
  // Success box variables
  showSuccess: boolean = false;

  constructor(private taskRequisitionService: TaskRequisitionService, private router: Router) {
    this.listTaskRequisitions();
  }

  listTaskRequisitions() {
    this.taskRequisitionService.listTaskRequisitions()
      .then((taskRequisitionList: any) => {
        this.taskRequisitionList = taskRequisitionList;
        this.taskRequisitionList = this.taskRequisitionList.filter(taskRequisition => taskRequisition.status === 'Pending');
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
    }
    else{
      return "No Type";
    }
  }

  approveTask(taskRequisition: any) {
    console.log(taskRequisition.id);
    this.taskRequisitionService.approveTask(taskRequisition.id).then(() => {
      this.showSuccess = true;
      const destinationUrl = '/taskRequisitions';
      setTimeout(() => {
        this.router.navigateByUrl("/", { skipLocationChange: true }).then(() => {
          this.router.navigate([destinationUrl]);
        });
      }, 1500); // 1500 milliseconds = 1.5 seconds
    }).catch((error: any) => {
      this.showErrorMessage(error.errorText);
    });
  }

  declineTask(taskRequisition: any) {
    console.log(taskRequisition.id);
    this.taskRequisitionService.declineTask(taskRequisition.id).then(() => {
      this.showSuccess = true;
      const destinationUrl = '/taskRequisitions';
      setTimeout(() => {
        this.router.navigateByUrl("/", { skipLocationChange: true }).then(() => {
          this.router.navigate([destinationUrl]);
        });
      }, 1500); // 1500 milliseconds = 1.5 seconds
    }).catch((error: any) => {
      this.showErrorMessage(error.errorText);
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
