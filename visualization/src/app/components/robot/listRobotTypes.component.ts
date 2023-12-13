import { Component } from "@angular/core";
import { CommonModule } from "@angular/common";
import { RouterLink } from "@angular/router";
import { RobotTypeService } from "../../service/robotType-service.service";
import { RobotType } from "../../model/robotType";

@Component({
  selector: "app-building-list",
  standalone: true,
  imports: [CommonModule, RouterLink],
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
          <div *ngFor="let robotType of robotTypeList" class="card">
              <div class="card-body">
                  <i class="fas fa-robot"></i>
                  <h5 class="card-title">{{ robotType.code }}</h5>
                  <div class="details">
                      <p><strong>Brand:</strong> {{ robotType.brand }}</p>
                      <p><strong>Model:</strong> {{ robotType.model }}</p>
                      <p><strong>Task Type:</strong> {{ robotType.taskType }}</p>
                  </div>
                  <a [routerLink]="['/robotCreate', robotType.code.toString()]"
                     [attr.data-cy]="'robotType-select-' + robotType.code">
                      <button class="btn btn-primary">
                          <i class="fas fa-hand-pointer"></i> Select
                      </button>
                  </a>
              </div>
          </div>
      </div>
  `,
  styleUrls: ["../building/buildingList.component.css"]

})

export class ListRobotTypeComponent {
  robotTypeList: RobotType[] = [];

  constructor(private robotTypeService: RobotTypeService) {
    this.listRobotTypes();
  }

  listRobotTypes() {
    this.robotTypeService.listRobotTypes()
      .then((robotTypeList: any) => {
        this.robotTypeList = robotTypeList;
      })
      .catch((error: any) => {
        console.error(error);
      });
  }

  /* toggleSelection(robotType: any) {
    // If the robotType is already selected, unselect it
    if (this.chosenRobotType === robotType) {
      this.chosenRobotType = null;
    } else {
      this.chosenRobotType = robotType;
    }
  }

  isCardSelected(robotType: any): boolean {
    return this.chosenRobotType === robotType;
  } */
}
