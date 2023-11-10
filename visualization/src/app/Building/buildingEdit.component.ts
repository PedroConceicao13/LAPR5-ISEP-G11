import {Component, inject} from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from "@angular/router";
import {HousingLocationComponent} from "../housing-location/housing-location.component";
import {HousingLocation} from "../houselocation";
import {HousingService} from "../housing.service";
import routes from "../routes";
import { BuildingService } from "../service/building-service.service";

@Component({
  selector: 'app-building-edit',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
      <section>
          <header class="brand-name">

              <nav>
                  <ul class="menuItems">
                      <li><a [routerLink]="['/building']">
                          <img class="brand-logo" src="/assets/logo.svg" alt="logo" aria-hidden="true">
                      </a></li>
                  </ul>
              </nav>
          </header>

      </section>
      <section class="body">
          <div class="container">
              <div class="text">
                  Insert Data
              </div>
              <form action="#">
                  <div class="form-row">
                      <div class="input-data">
                          <input type="text" >
                          <div class="underline"></div>
                          <label for="">Building Name</label>
                      </div>
                  </div>
                  <div class="form-row">
                      <div class="input-data">
                          <input type="text" >
                          <div class="underline"></div>
                          <label for="">Max length</label>
                      </div>
                      <div class="input-data">
                          <input type="text" >
                          <div class="underline"></div>
                          <label for="">Max width</label>
                      </div>
                  </div>
                  <div class="form-row">
                      <div class="input-data textarea">
                          <textarea rows="8" cols="80" ></textarea>
                          <br />
                          <div class="underline"></div>
                          <label for="">Description</label>
                          <br />
                          <div class="form-row submit-btn">
                              <div class="input-data">
                                  <div class="inner"></div>
                                  <a [routerLink]="['/building']"><input type="submit" value="submit" (click)="editBuilding()" > </a>
                              </div>
                          </div>
                        </div>
                    </div>
              </form>
          </div>
          </section>
  `,
  styleUrls: ["./buildingCreate.component.css"]

})

export class BuildingEditComponent{
  buildingService: BuildingService = inject(BuildingService);
  route: ActivatedRoute = inject(ActivatedRoute);
  buildingCode: string | null = "";

  constructor() {
    this.buildingCode = this.route.snapshot.paramMap.get('id');
  }

  editBuilding(){

    const name = document.getElementsByTagName("input")[0].value;
    const maxLength = Number(document.getElementsByTagName("input")[1].value);
    const maxWidth = Number(document.getElementsByTagName("input")[2].value);
    const description = document.getElementsByTagName("textarea")[0].value;

    this.buildingService.editBuilding(this.buildingCode, name, maxLength, maxWidth, description).then(result => {
      alert("Building edited successfully with status " + result);
    }).catch((err: any) => {
      console.error(err);
      alert("Error editing building!");
    });
  }

}
