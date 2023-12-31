import { Component } from "@angular/core";
import { CommonModule } from "@angular/common";
import { Router, RouterLink } from "@angular/router";
import { FormsModule } from "@angular/forms";
import {TaskService} from "../../service/task-service-service";
import {Task} from "../../model/task";
import {UserService} from "../../service/user-service.service";


@Component({
  selector: "app-building-list",
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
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
    <div class="card-container">
      <h2>Select the Algorithm you would like to use</h2>
          <div *ngFor="let task of taskList" class="card">
        <div class="card-body">
          <i class="fas fa-check-square"></i>
          <h5 class="card-title">{{ getTitle(task) }}</h5>
          <div class="details" *ngIf="task.type === 'PickUpDelivery'">
            <!-- Display PickUpDelivery details -->
            <p><strong>TaskType: </strong> {{ task.type }}</p>
            <p><strong>SenderName: </strong> {{ task.senderName }}</p>
            <p><strong>ReceiverName: </strong> {{ task.receiverName }}</p>
            <p><strong>RoomPickUpId: </strong> {{ task.roomPickUpID }}</p>
            <p><strong>RoomDeliveryId: </strong>{{ task.roomDeliveryID }} </p>
            <p><strong>Description:</strong> {{ task.description }}</p>
            <p><strong>UserID: </strong>{{ email }}</p>
            <p><strong>TaskOwner: </strong>{{ firstName }} {{ lastName }}</p>
            <p data-cy="status"><strong>Status:</strong> {{ task.status }}</p>
          </div>
          <div class="details" *ngIf="task.type === 'Surveillance'">
            <!-- Display Surveillance details -->
            <p><strong>TaskType: </strong> {{ task.type }}</p>
            <p><strong>StartPosition: </strong> {{ task.roomPickUpID }}</p>
            <p><strong>EndPosition: </strong> {{ task.roomDeliveryID }}</p>
            <p><strong>EmergencyNumber: </strong> {{ task.phoneNumber }}</p>
            <p><strong>Description: </strong>{{ task.description }}</p>
            <p><strong>UserID: </strong>{{ email }}</p>
            <p><strong>TaskOwner: </strong>{{ firstName }} {{ lastName }}</p>
            <p data-cy="status"><strong>Status:</strong> {{ task.status }}</p>
          </div>
        </div>
    </div>
    </div>
    <div class="card_to_choose" *ngIf="pendingTasks.length >=4">
      <a [routerLink]="['/showSequenceGenetic']" data-item="Create">
        <h2>Get Sequence with Genetic Algorithm</h2>
      </a>
    </div>
    <div class="card_to_choose" *ngIf="pendingTasks.length <= 7 && pendingTasks.length>1">
      <a [routerLink]="['/showSequenceBetter']" data-item="Create">
        <h2>Get Sequence with Algorithm that considers all cases</h2>
      </a>
    </div>
  `,
  styleUrls: ["betterSequenceTask.component.css"]
})

export class BetterSequenceTaskComponent {

  taskList: any[] = [];
  pendingTasks: any[] = [];
  showError: boolean = false;
  errorText: string = "Error: Something went wrong!";
  userService: UserService;
  email: string = "";
  firstName: string = "";
  lastName: string = "";

  constructor(private taskService: TaskService,userService: UserService) {
    this.listTasks();
    this.userService = userService;
  }

  listTasks() {
    this.taskService.listTasks()
      .then((tasks: any) => {
        this.taskList = tasks;
        for (let task of this.taskList) {
          if (task.status === "Pending") {
            this.pendingTasks.push(task);
          }
        }
      })
      .catch((err: any) => {
        console.error(err);
      });
  }


  getTitle(task: any): string {
    if (task.type === "PickUpDelivery") {
      const code = task.id.substring(0, 6)
      return `TASKPU-${code}`
    } else if (task.type === "Surveillance") {
      const code = task.id.substring(0, 6)
      return `TASKS-${code}`;
    } else {
      return "No Type";
    }
  }

  ngOnInit(): void {
    this.userService.profile().then(userProfile => {
      this.email = userProfile.email;
      this.firstName = userProfile.firstName;
      this.lastName = userProfile.lastName;
    }).catch(error => {
      console.error(error);
    });
  }
}
