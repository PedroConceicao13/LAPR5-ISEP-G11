import {Component, inject} from '@angular/core';
import { CommonModule } from '@angular/common';
import {RouterLink} from '@angular/router';
import {RobotTypeService} from "../service/robotType-service.service";

@Component({
  selector: 'app-building-list',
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
      <div *ngFor="let robotType of robotTypeList" class="card">
        <div class="card-body">
          <i class="fas fa-robot"></i>
          <h5 class="card-title">{{ robotType.code }}</h5>
          <div class="details">
            <p><strong>Brand:</strong> {{ robotType.brand }}</p>
            <p><strong>Model:</strong> {{ robotType.model }}</p>
            <p><strong>Task Type:</strong> {{ robotType.taskType }}</p>
          </div>
          <a [routerLink]="['/robotCreate', robotType.domainId.toString()]">
            <button class="btn btn-primary">
              <i class="fas fa-check"></i> Choose
            </button>
          </a>
        </div>
      </div>
    </div>
  `,
  styleUrls: ["../Building/buildingList.component.css"]

})

export class ListRobotTypeComponent{
  robotTypeList: any[] = [];


  constructor(private robotTypeService: RobotTypeService) {
    this.listRobotTypes();
  }

  listRobotTypes(){
    this.robotTypeService.listRobotTypes()
      .then((robotTypeList: any) => {
        this.robotTypeList = robotTypeList;
      })
      .catch((error: any) => {
        console.log(error);
      });
  }
}
