import { Component } from "@angular/core";
import { CommonModule } from "@angular/common";
import {Router, RouterLink} from "@angular/router";

@Component({
  selector: "app-floor-create",
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
      <nav>
          <a [routerLink]="['/homeTask']">
              <i class="fa fa-home" aria-hidden="true"></i> Home
          </a>
          <img src="../../../assets/isepinho.png" alt="ISEP" class="isep">
      </nav>
      <div class="card-container">
          <h2>Select one task type</h2>
          <div *ngFor="let taskType of taskTypeList" class="card" [class.selected]="isCardSelected(taskType)"
               (click)="selectTaskType(taskType)">
              <div class="card-body">
                  <i class="fas fa-robot"></i>
                  <div class="details">
                      <p><strong></strong>{{ taskType }}</p>
                  </div>
              </div>
          </div>
              <button class="submit-button" type="button" (click)="select(selectedTaskType)" [disabled]="isSubmitDisabled()">Submit
              </button>
      </div>
  `,
  styleUrls: ["../robot_type/robotTypeSelectTasks.component.css"]

})

export class ChooseTaskTypeComponent {
  // Error box variables
  showError: boolean = false;
  errorText: string = "Error: Something went wrong!";
  // Success box variables
  showSuccess: boolean = false;

  // Selection
  selectedTaskType: any;
  taskTypeList: any[] = ["Surveillance", "PickUpDelivery"];
  router: Router;

  constructor(router: Router) {
    this.router = router;
  }

  selectTaskType(taskType: any) {
    this.selectedTaskType = taskType;
  }

  isCardSelected(taskType: any): boolean {
    return this.selectedTaskType === taskType;
  }

  isSubmitDisabled(): boolean {
    return !this.selectedTaskType;
  }

  select(selectedTaskType: string) {
    if(selectedTaskType === "Surveillance"){
     this.router.navigate(["/listBuildingsForRequisition" + "/" + selectedTaskType]);
    }
    else if(selectedTaskType === "PickUpDelivery"){
      // TODO: New route for PickUpDelivery
      this.router.navigate(["/selectTwoRoomsForRequisitions" + "/" + selectedTaskType])
    }
  }
}
