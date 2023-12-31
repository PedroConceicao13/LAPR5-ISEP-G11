import {Component} from "@angular/core";
import {CommonModule} from "@angular/common";
import {ActivatedRoute, RouterLink} from "@angular/router";
import {HousingLocationComponent} from "../housing-location/housing-location.component";
import {PathsService} from "../../service/path-service.service";
import {TaskService} from "../../service/task-service-service";

@Component({
  selector: "app-passage-list-from-building",
  standalone: true,
  imports: [CommonModule, RouterLink, HousingLocationComponent],
  template: `
      <nav>
          <a [routerLink]="['/home']">
              <i class="fa fa-home" aria-hidden="true"></i> Home
          </a>
          <!-- <a href="#about">About Us</a> -->
          <img src="../../../assets/isepinho.png" alt="ISEP" class="isep">
      </nav>
      <div class="card-container">
          <div class="card-body">
              <div class="details">
                  <p><strong>Tasks ordered: </strong>{{ tasks }}</p>
              </div>
          </div>
      </div>
  `,
  styleUrls: ["./showSequences.component.scss"]

})

export class ShowSequenceBetterComponent {
  showError: boolean = false;
  errorText: string = "Error: Something went wrong!";
  paths: any[] = [];
  tasks: string = "";

  constructor(private taskService: TaskService) {
    this.getTasksOrdered();
  }

  getTasksOrdered() {
    this.taskService.getOrderedTasksAllOptions()
      .then((paths: any) => {
        let jsonString: string;

        if (typeof paths === 'string') {
          jsonString = paths;
        } else if (typeof paths === 'object') {
          // Assuming paths is an object and you want to convert it to JSON
          jsonString = JSON.stringify(paths);
        } else {
          console.error('Unexpected type for paths:', typeof paths);
          return;
        }

        const index = jsonString.indexOf('{');
        const pathData = JSON.parse(jsonString.substring(index));

        this.tasks = pathData.tasks;
      }).catch((err: any) => {
      console.error(err);
    });
  }
}
