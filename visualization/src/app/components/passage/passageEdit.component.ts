import { Component } from "@angular/core";
import { CommonModule } from "@angular/common";
import { ActivatedRoute, Router, RouterLink } from "@angular/router";
import { FloorService } from "../../service/floor-service.service";
import { PassageService } from "../../service/passage-service.service";
import { Floor } from "../../model/floor";

@Component({
  selector: "app-floor-edit",
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
      <nav>
          <a [routerLink]="['/homeCampus']">
              <i class="fa fa-home" aria-hidden="true"></i> Home
          </a>
          <!-- <a href="#about">About Us</a> -->
          <img src="../../../assets/isepinho.png" alt="ISEP" class="isep">
      </nav>
      <div class="background">
          <div class="shape"></div>
          <div class="shape"></div>
      </div>

      <div class="form" onclick="onclick">
          <h2>Editing Passage</h2>
          <h3>Insert your data</h3>

          <div class="form-row">
              <div class="input-field">
                  <label for="floorA">Change floor A</label>
                  <select id="floorA">
                      <option value="">None</option>
                      <option *ngFor="let floorA of floorList"
                              [value]="floorA.domain_id">{{floorA.buildingCode + floorA.floorNumber}}</option>
                  </select>
              </div>

              <div class="input-field">
                  <label for="floorB">Change floor B</label>
                  <select id="floorB">
                      <option value="">None</option>
                      <option *ngFor="let floorB of floorList"
                              [value]="floorB.domain_id">{{floorB.buildingCode + floorB.floorNumber}}</option>
                  </select>
              </div>
          </div>
          <button data-cy="create-button" class="dynamic-button" type="button" (click)="editPassage()">Submit</button>
      </div>
      <div class="error-box" [ngClass]="{'show': showError}">
          <p>{{ errorText }}</p>
      </div>
      <div class="success-box" [ngClass]="{'show': showSuccess}">
          <p>Passage edited successfully!</p>
      </div>
  `,
  styleUrls: ["./passage.component.scss"]

})

export class PassageEditComponent {
  // Error box variables
  showError: boolean = false;
  errorText: string = "Error: Something went wrong!";
  // Success box variables
  showSuccess: boolean = false;

  route: ActivatedRoute;
  router: Router;
  passageService: PassageService;
  floorService: FloorService;
  floorList: Floor[] = [];


  constructor(passageService: PassageService, floorService: FloorService, route: ActivatedRoute, router: Router) {
    this.router = router;
    this.route = route;
    this.passageService = passageService;
    this.floorService = floorService;
    this.listFloors();
  }

  listFloors() {
    this.floorService.listFloors()
      .then((floorList: any) => {
        this.floorList = floorList;
      }).catch((err: any) => {
      console.log(err);
    });
  }

  editPassage() {
    const passageId = this.route.snapshot.paramMap.get("passageId") ?? "";
    let floorA = document.getElementsByTagName("select")[0].value;
    let floorB = document.getElementsByTagName("select")[1].value;

    if (floorA != "" || floorB != "") {
      this.passageService.editPassage(passageId, floorA, floorB)
        .then(
          () => {
            this.showSuccess = true;
            setTimeout(() => {
              this.router.navigate(["/passage"]);
            }, 2000);
          }
        ).catch((err: any) => {
        this.showErrorMessage(err);
      });
    }
  }

  showErrorMessage(message: string) {
    this.errorText = message;
    this.showError = true;

    setTimeout(() => {
      this.hideError();
    }, 3000);
  }

  hideError() {
    this.showError = false;
  }
}
