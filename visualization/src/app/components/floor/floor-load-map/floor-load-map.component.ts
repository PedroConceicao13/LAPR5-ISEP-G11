import { Component } from "@angular/core";
import { ActivatedRoute, RouterLink } from "@angular/router";
import { LoaderService } from "../../../service/map-service.service";
import { CommonModule } from "@angular/common";

@Component({
  selector: 'app-floor-load-map',
  styleUrls: ['../floorCreate.component.css', './floor-load-map.component.css'],
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
      <nav>
          <a href="/homeCampus">
              <i class="fa fa-home" aria-hidden="true"></i> Home
          </a>
          <!-- <a href="#about">About Us</a> -->
          <img src="../../../../assets/isepinho.png" alt="ISEP" class="isep">
      </nav>
      <section>
      </section>
      <div class="form" onclick="onclick">
          <h2>Upload your map</h2>
          <div class="form-row">
              <div class="file-input">
                  <label for="fileInput">Upload File</label>
                  <input type="file" id="fileInput" name="fileInput">
              </div>
          </div>
          <button class="dynamic-button" type="button" (click)="uploadMap()">Upload</button>
      </div>
      <div class="error" *ngIf="showError">
          <p>{{ errorText }}</p>
      </div>
      <div class="success" *ngIf="showSuccess">
          <p>Map uploaded successfully!</p>
      </div>
  `
})


export class FloorLoadMapComponent {
  loaderService : LoaderService
  route : ActivatedRoute
  showError: boolean = false;
  errorText: string = "Error: Something went wrong!";
  showSuccess: boolean = false;

  constructor(loaderService: LoaderService, route: ActivatedRoute) {
    this.loaderService = loaderService;
    this.route = route;
  }

  uploadMap() {
    const floorId = this.route.snapshot.paramMap.get("domain_id") ?? "";
    const fileInput = document.getElementById("fileInput") ;

    console.log(floorId)
    // @ts-ignore
    const file = fileInput.files[0];
    this.loaderService.load(floorId, file).then(() => {
      this.showSuccess = true;
      setTimeout(() => {
        this.showSuccess = false;
      }, 3000);
    }).catch((error) => {
      this.showErrorMessage(error.message);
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
