import { Component } from "@angular/core";
import { CommonModule } from "@angular/common";
import { RouterLink } from "@angular/router";
import { RobotService } from "../service/robot-service.service";

@Component({
  selector: "app-building-list",
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <nav>
      <a [routerLink]="['/homeFleet']">
        <i class="fa fa-home" aria-hidden="true"></i> Home
      </a>
      <a href="#about">About Us</a>
      <img src="assets/isepinho.svg" alt="ISEP" class="isep">
    </nav>
    <div class="card-container">
      <div *ngFor="let robot of robotList" class="card">
        <div class="card-body">
          <i class="fas fa-building"></i>
          <h5 class="card-title">{{ robot.nickname }}</h5>
          <div class="details">
            <p><strong>Serial Number: </strong> {{ robot.serialNumber }}</p>
            <p><strong>Code:</strong> {{ robot.code }}</p>
            <p *ngIf="robot.description"><strong>Description:</strong> {{ robot.description }}</p>
            <p><strong>Status:</strong> {{ robot.status }}</p>
            <p><strong>RobotType: </strong> {{ robot.robotTypeId }}</p>
          </div>
        </div>
      </div>
      <div class="card">
        <a [routerLink]="['/robotCreate']" data-item="Create">
          <div class="createIcon">
            <i class="fa fa-plus"></i>
          </div>
        </a>
      </div>
    </div>


  `,
  styleUrls: ["./robot.component.css"]

})

export class RobotComponent {
  robotList: any[] = [];
  filteredBuildingList: any[] = [];

  constructor(private robotService: RobotService) {
    this.listRobots();
  }

  listRobots() {
    this.robotService.listRobots()
      .then((robotList: any) => {
        this.robotList = robotList;
      })
      .catch((err: any) => {
        console.error(err);
      });
  }
}
