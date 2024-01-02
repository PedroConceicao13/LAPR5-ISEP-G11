import {Component, inject} from '@angular/core';
import { CommonModule } from '@angular/common';
import {ActivatedRoute, Router, RouterLink} from "@angular/router";
import { LoaderService } from "../../../service/map-service.service";


@Component({
  selector: 'app-view-map',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
      <nav>
          <a [routerLink]="['/homeCampus']">
              <i class="fa fa-home" aria-hidden="true"></i> Home
          </a>
          <!-- <a href="#about">About Us</a> -->
          <img src="../../../../assets/isepinho.png" alt="ISEP" class="isep">
          <div class="logout">
              <a [routerLink]="['/']">
                  <i class="fa fa-sign-out" aria-hidden="true"></i> Logout
              </a>
          </div>
      </nav>

      <div class="form" onclick="onclick">
          <h2>Map selected!</h2>
          <h3>Click on Confirm! for the 3D View of the Map</h3>
          <button class="submit-button" type="button" (click)="view()">Confirm</button>

      </div>
  `,
  styleUrls: ["./ListBuildingToListFloorForViewingMap.component.css"]

})

export class ViewMapComponent{
  loaderService: LoaderService= inject(LoaderService);
  url :string = "";
  router: Router = inject(Router);
  route: ActivatedRoute = inject(ActivatedRoute);
  isLoading: boolean = false;
  floorId: string | null = this.route.snapshot.paramMap.get('domain_id');

  constructor() {

  }
  async view() {
    const id = this.floorId;
    this.isLoading = true; // Set isLoading to true to indicate the loading process

    try {
      // @ts-ignore
      this.url= await this.loaderService.view(id);

      if (this.url !="") {
        this.url = "./../../assets/mazes/" + id + ".json";
        this.router.navigate(['/plant'], { queryParams: { url: this.url } });
      } else {
        alert('Map not loaded');
      }
    } catch (error) {
      alert('Error occurred while fetching data');
    } finally {
      this.isLoading = false; // Set isLoading to false regardless of success or failure
    }
  }

}
