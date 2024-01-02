import { Component } from "@angular/core";
import { CommonModule } from "@angular/common";
import { ActivatedRoute, Router, RouterLink } from "@angular/router";
import { FloorService } from "../../service/floor-service.service";

@Component({
  selector: 'app-floor-edit',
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
      <section>
      </section>
      <div class="background">
          <div class="shape"></div>
          <div class="shape"></div>
      </div>

      <div class="form" onclick="onclick">
          <h2>Editing the Floor</h2>
          <h3>Insert your data</h3>

          <div class="form-row">
              <div class="input-field">
                  <label for="floorNumber">Floor Number</label>
                  <input type="text" placeholder="Floor Number" id="floorNumber">
              </div>

              <div class="input-field">
                  <label for="description">Description</label>
                  <input type="text" placeholder="Description" id="description">
              </div>
          </div>

          <div class="form-row">
              <div class="input-field">
                  <label for="length">Length</label>
                  <input type="text" placeholder="Length" id="length">
              </div>

              <div class="input-field">
                  <label for="width">Width</label>
                  <input type="text" placeholder="Width" id="width">
              </div>
          </div>
          <div class="error-box" [ngClass]="{'show': showError}">
              <p>{{ errorText }}</p>
          </div>
          <div class="success-box" [ngClass]="{'show': showSuccess}">
              <p>Floor edited successfully!</p>
          </div>
          <button data-cy="submit-button" class="dynamic-button" type="button" (click)="editFloor()">Submit</button>
      </div>
  `,
  styleUrls: ["./floorCreate.component.css"]

})

export class FloorEditComponent {
  floorService: FloorService
  route: ActivatedRoute
  router: Router
  domain_id: string;
  // Error box variables
  showError: boolean = false;
  errorText: string = "Error: Something went wrong!";
  // Success box variables
  showSuccess: boolean = false;

  constructor(floorService: FloorService, route: ActivatedRoute, router: Router) {
    this.router = router;
    this.floorService = floorService;
    this.route = route;
    this.domain_id = this.route.snapshot.paramMap.get('domain_id') ?? "";
  }

  editFloor() {

    let floorNumber: number = 0;
    let description = "";
    let length = 0;
    let width = 0;

    if (document.getElementsByTagName("input")[0].value !== "") {
      floorNumber = Number(document.getElementsByTagName("input")[0].value);
    }

    if (document.getElementsByTagName("input")[1].value !== "") {
      description = document.getElementsByTagName("input")[1].value;
    }

    if (document.getElementsByTagName("input")[2].value !== "") {
      length = Number(document.getElementsByTagName("input")[2].value);
    }

    if (document.getElementsByTagName("input")[3].value !== "") {
      width = Number(document.getElementsByTagName("input")[3].value);
    }

    this.floorService.editFloor(this.domain_id, floorNumber, length, width, description)
      .then(
        () => {
          this.showSuccess = true;
          setTimeout(() => {
            this.router.navigate(['/floor']);
          }, 2000);
        }
      ).catch(
      (err: any) => {
        this.showErrorMessage(err);
      });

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
