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
              </div>
          </div>
          <div class="card">
              <a [routerLink]="['/selectTasks']" data-item="Create">
                  <div class="createIcon">
                      <i class="fa fa-plus"></i>
                  </div>
              </a>
          </div>
      </div>
  `,
  styleUrls: ["../floor/floor.component.css"]

})

export class RobotTypeComponent {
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
}
