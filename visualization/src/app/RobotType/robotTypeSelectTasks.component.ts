import { Component, inject } from "@angular/core";
import { CommonModule } from "@angular/common";
import { RouterLink } from "@angular/router";
import { FloorService } from "../service/floor-service.service";
import { PassageService } from "../service/passage-service.service";

@Component({
  selector: "app-floor-create",
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <nav>
      <a [routerLink]="['/home']">
        <i class="fa fa-home" aria-hidden="true"></i> Home
      </a>
      <!-- <a href="#about">About Us</a> -->
      <img src="assets/isepinho.png" alt="ISEP" class="isep">
    </nav>
    <div class="card-container">
      <h2>Select one or more task types</h2>
      <div *ngFor="let taskType of taskTypeList"  class="card" [class.selected]="isCardSelected(taskType)"
           (click)="toggleSelection(taskType)">
        <div class="card-body">
          <i class="fas fa-robot"></i>
          <div class="details">
            <p><strong></strong>{{ taskType }}</p>
        </div>
        </div>
      </div>
      <a [routerLink]="['/robotTypeCreate', { selectedTaskTypes }]" >
        <button class="submit-button" type="button" [disabled]="isSubmitDisabled()">Submit
        </button>
      </a>
    </div>
  `,
  styleUrls: ["robotTypeSelectTasks.component.css"]

})

export class RobotTypeSelectTasksComponent {
  // Error box variables
  showError: boolean = false;
  errorText: string = "Error: Something went wrong!";
  // Success box variables
  showSuccess: boolean = false;

  // Selection
  selectedTaskTypes: any[] = [];
  taskTypeList: any[] = ["SURVEILLANCE", "DELIVERY"];

  constructor() {
  }

  toggleSelection(taskType: any) {
    if (this.selectedTaskTypes.includes(taskType)) {
      this.selectedTaskTypes.splice(this.selectedTaskTypes.indexOf(taskType), 1);
      return;
    }
    this.selectedTaskTypes.push(taskType);
  }

  isCardSelected(taskType: any): boolean {
    return this.selectedTaskTypes.includes(taskType);
  }

  isSubmitDisabled(): boolean {
    return this.selectedTaskTypes.length === 0;
  }
}
