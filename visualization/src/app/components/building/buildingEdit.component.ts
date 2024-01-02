import { Component } from "@angular/core";
import { CommonModule } from "@angular/common";
import { ActivatedRoute, Router, RouterLink } from "@angular/router";
import { BuildingService } from "../../service/building-service.service";

@Component({
  selector: 'app-building-edit',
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
          <h2>Editing the Building {{buildingCode}}</h2>
          <h3>Insert your data</h3>

          <div class="form-row">
              <div class="name-field">
                  <label for="buildingName">Building Name</label>
                  <input data-cy="buildingName" type="text" placeholder="Building Name" id="buildingName">
              </div>
          </div>

          <div class="form-row">
              <div class="input-field">
                  <label for="length">Max Length</label>
                  <input data-cy="length" type="text" placeholder="Max Length" id="length">
              </div>

              <div class="input-field">
                  <label for="width">Max Width</label>
                  <input data-cy="width" type="text" placeholder="Max Width" id="width">
              </div>
          </div>

          <div class="form-row">
              <div class="description-field">
                  <label for="description">Description</label>
                  <textarea data-cy="description" placeholder="Description" id="description"></textarea>
              </div>
          </div>
          <div class="error-box" [ngClass]="{'show': showError}">
              <p>{{ errorText }}</p>
          </div>
          <div class="success-box" [ngClass]="{'show': showSuccess}">
              <p>Building edited successfully!</p>
          </div>
          <button data-cy="edit-button" class="dynamic-button" type="button" (click)="editBuilding()">Submit</button>
      </div>
  `,
  styleUrls: ["./buildingCreate.component.css"]

})

export class BuildingEditComponent{
  buildingService: BuildingService;
  route: ActivatedRoute;
  router: Router;
  buildingCode: string;
  showError: boolean = false;
  errorText: string = "Error: Something went wrong!";
  // Success box variables
  showSuccess: boolean = false;


  constructor(buildingService: BuildingService, route: ActivatedRoute, router: Router) {
    this.buildingService = buildingService;
    this.route = route;
    this.router = router;
    this.buildingCode = this.route.snapshot.paramMap.get('id') ?? "";
  }

  editBuilding(){

    let name = "";
    const maxLength = Number(document.getElementsByTagName("input")[1].value);
    const maxWidth = Number(document.getElementsByTagName("input")[2].value);
    let description = "";

    if(document.getElementsByTagName( "input" )[0].value !== ""){
      name = document.getElementsByTagName("input")[0].value;
    }

    if(document.getElementsByTagName( "textarea" )[0].value !== ""){
      description = document.getElementsByTagName("textarea")[0].value;
    }

    this.buildingService.editBuilding(this.buildingCode, name, maxLength, maxWidth, description).then(() => {
        this.showSuccess = true;
        setTimeout(() => {
          this.router.navigate(['/building']);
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
