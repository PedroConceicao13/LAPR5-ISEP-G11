import { Component } from "@angular/core";
import { CommonModule } from "@angular/common";
import { ActivatedRoute, Router, RouterLink } from "@angular/router";
import { FloorService } from "../../service/floor-service.service";

@Component({
    selector: 'app-floor-create',
    standalone: true,
    imports: [CommonModule, RouterLink],
    template: `
        <nav>
            <a [routerLink]="['/homeCampus']">
                <i class="fa fa-home" aria-hidden="true"></i> Home
            </a>
            <img src="../../../assets/isepinho.png" alt="ISEP" class="isep">
        </nav>
        <section>
        </section>
        <div class="background">
            <div class="shape"></div>
            <div class="shape"></div>
        </div>

        <div class="form" onclick="onclick">
            <h2>Create a new Floor</h2>
            <h3>Insert your data</h3>

            <div class="form-row">
                <div class="input-field">
                    <label for="floorNumber">Floor Number</label>
                    <input data-cy="floorNumber" type="text" placeholder="Floor Number" id="floorNumber">
                </div>

                <div class="input-field">
                    <label for="description">Description</label>
                    <input data-cy="description" type="text" placeholder="Description" id="description">
                </div>
            </div>

            <div class="form-row">
                <div class="input-field">
                    <label for="length">Length</label>
                    <input data-cy="length" type="text" placeholder="Length" id="length">
                </div>

                <div class="input-field">
                    <label for="width">Width</label>
                    <input data-cy="width" type="text" placeholder="Width" id="width">
                </div>
            </div>
            <div class="error-box" [ngClass]="{'show': showError}">
                <p>{{ errorText }}</p>
            </div>
            <div class="success-box" [ngClass]="{'show': showSuccess}">
                <p>Floor created successfully!</p>
            </div>
            <button data-cy="create-button" class="dynamic-button" type="button" (click)="createFloor()">Submit</button>
        </div>
    `,
    styleUrls: ["./floorCreate.component.css"]

})

export class FloorCreateComponent {
  floorService: FloorService
  route: ActivatedRoute
  router: Router;
  buildingCode: string;
  // Error box variables
  showError: boolean = false;
  errorText: string = "Error: Something went wrong!";
  // Success box variables
  showSuccess: boolean = false;

    constructor(floorService: FloorService, route: ActivatedRoute, router: Router) {
      this.floorService = floorService;
      this.route = route;
      this.router = router;
      this.buildingCode = this.route.snapshot.paramMap.get('buildingCode') ?? "";
    }

   createFloor() {

     const floorNumber = Number(document.getElementsByTagName("input")[0].value);
     const length = Number(document.getElementsByTagName("input")[2].value);
     const width = Number(document.getElementsByTagName("input")[3].value);
     let description = "";

     if ( floorNumber === null || length === null || width === null || isNaN(floorNumber) || isNaN(length) || isNaN(width)){
       this.showErrorMessage("Please fill in all mandatory fields");
       return;
     }

     if (document.getElementsByTagName("input")[1].value !== "") {
       description = document.getElementsByTagName("input")[1].value;
     }

     this.floorService.createFloor(floorNumber, length, width, this.buildingCode, description).then(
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
