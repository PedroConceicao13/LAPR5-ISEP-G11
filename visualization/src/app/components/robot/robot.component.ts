import { Component } from "@angular/core";
import { CommonModule } from "@angular/common";
import { Router, RouterLink } from "@angular/router";
import { RobotService } from "../../service/robot-service.service";
import { Robot } from "../../model/robot";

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
          <div data-cy="robot-card" *ngFor="let robot of robotList" class="card">
              <div class="card-body">
                  <i class="fas fa-robot"></i>
                  <h5 class="card-title">{{ robot.nickname }}</h5>
                  <div class="details">
                      <p><strong>Serial Number: </strong> {{ robot.serialNumber }}</p>
                      <p><strong>Code:</strong> {{ robot.code }}</p>
                      <p *ngIf="robot.description"><strong>Description:</strong> {{ robot.description }}</p>
                      <p data-cy="status"><strong>Status:</strong> {{ robot.status }}</p>
                      <p><strong>RobotType: </strong> {{ robot.robotTypeCode }}</p>
                  </div>
                  <div *ngIf="robot.status === 'Disabled'" class="power-off disabled">
                      <i data-cy="power-button-disabled" class="fas fa-power-off"
                         (click)="disableRobot(robot.code)"></i>
                  </div>
                  <div *ngIf="robot.status === 'Enabled'" class="power-off enabled">
                      <i data-cy="power-button-enabled" class="fas fa-power-off" (click)="disableRobot(robot.code)"></i>
                  </div>
              </div>
          </div>
          <div class="card">
              <a [routerLink]="['/listRobotType']" data-item="Create">
                  <div class="createIcon">
                      <i class="fa fa-plus"></i>
                  </div>
              </a>
          </div>
      </div>
  `,
  styleUrls: ["../passage/passage.component.scss", "./robot.component.css"]

})

export class RobotComponent {
  robotList: Robot[] = [];

  constructor(private robotService: RobotService, private router: Router) {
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

  disableRobot(code: string) {
    this.robotService.disableRobot(code);
    // Refresh page
    const currentUrl = this.router.url;
    this.router.navigateByUrl("/", { skipLocationChange: true }).then(() => {
      this.router.navigate([currentUrl]);
    });
  }
}
