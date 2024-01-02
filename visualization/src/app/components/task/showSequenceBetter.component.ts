import {Component} from "@angular/core";
import {CommonModule} from "@angular/common";
import {ActivatedRoute, RouterLink} from "@angular/router";
import {HousingLocationComponent} from "../housing-location/housing-location.component";
import {PathsService} from "../../service/path-service.service";
import {TaskService} from "../../service/task-service-service";
import {RobotService} from "../../service/robot-service.service";

@Component({
  selector: "app-passage-list-from-building",
  standalone: true,
  imports: [CommonModule, RouterLink, HousingLocationComponent],
  template: `
      <nav>
          <a [routerLink]="['/homeTask']">
              <i class="fa fa-home" aria-hidden="true"></i> Home
          </a>
          <!-- <a href="#about">About Us</a> -->
          <img src="../../../assets/isepinho.png" alt="ISEP" class="isep">
      </nav>
      <div class="card-container">
        <div class="card-body">
          <div class="details">
            <p> PickUpDelivery Robot:  <strong>{{getRandomRobotPU()}}</strong></p>
            <p> Tasks order:  <strong>{{ tasksPU }}</strong></p>
            <p>Surveillance Robot:  <strong>{{getRandomRobotS()}}</strong></p>
            <p>Tasks order:  <strong>{{ tasksS }}</strong></p>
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
  robots: any[] = [];
  robot: string = "";
  robotPU: any[] = [];
  robotS: any[] = [];
  tasksPU: string = "";
  tasksS: string = "";

  constructor(private taskService: TaskService,private robotService: RobotService) {
    this.listRobots();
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

        const inputList: string[] = JSON.parse(this.tasks.replace(/'/g, '"'));

        this.tasksS = inputList.filter(item => item.startsWith('TASKS')).join(',');
        this.tasksPU = inputList.filter(item => item.startsWith('TASKPU')).join(',');

      }).catch((err: any) => {
      console.error(err);
    });
  }
  listRobots() {
    this.robotService.listRobots()
      .then((robotList: any) => {
        this.robotPU = robotList.filter((robot: { nickname: string; }) => robot.nickname.startsWith('PU'));
        this.robotS = robotList.filter((robot: { nickname: string; }) => robot.nickname.startsWith('S'));
      })
      .catch((err: any) => {
        console.error(err);
      });
  }

  getRandomRobotPU(): string {
    if (this.robotPU.length === 0) {
      return "";
    }


    const randomIndex = Math.floor(Math.random() * this.robotPU.length);

    return this.robotPU[randomIndex].nickname;
  }

  getRandomRobotS(): string {
    if (this.robotS.length === 0) {
      return "";
    }
    console.log(this.robotS);

    const randomIndex = Math.floor(Math.random() * this.robotS.length);

    return this.robotS[randomIndex].nickname;
  }
}
