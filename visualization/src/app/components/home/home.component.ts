import { Component,inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HousingLocationComponent } from '../housing-location/housing-location.component';
import { HousingLocation } from '../../houselocation';
import { HousingService } from '../../housing.service';
import {RouterLink} from '@angular/router';
import {ConsentPopupComponent} from "./consentPopup.component";
@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, HousingLocationComponent, RouterLink, ConsentPopupComponent],
  template: `
    <nav>
      <a [routerLink]="['/home']">
        <i class="fa fa-home" aria-hidden="true"></i> Home
      </a>
      <!-- <a href="#about">About Us</a> -->
      <a [routerLink]="['/']" data-item='Campus'>Campus</a>
      <a [routerLink]="['/building']" data-item='Building'>Building</a>
      <a [routerLink]="['/floor']" data-item='Floor'>Floor</a>
      <a [routerLink]="['/room']" data-item='Room'>Room</a>
      <a [routerLink]="['/lift']" data-item='Lift'>Lift</a>
      <a [routerLink]="['/passage']" data-item='Passage'>Passage</a>
      <a [routerLink]="['/selectTwoRooms']" data-item='Path'>Path</a>
      <img src="../../../assets/isepinho.png" alt="ISEP" class="isep">
      <div class="logout">
        <a [routerLink]="['/']">
          <i class="fa fa-sign-out" aria-hidden="true"></i> Logout
        </a>
      </div>
    </nav>
    <app-consent-popup *ngIf="showPopup" (consentGiven)="handleConsent($event)"></app-consent-popup>
    <div class="background">
      <div class="shape"></div>
      <div class="shape"></div>
    </div>

    <!--
    <div class="form" onclick="onclick">
      <h2>RobDroneGo</h2>
      <h3>Login Here</h3>

      <label for="username">Username</label>
      <input type="text" placeholder="Email or Phone" id="username">

      <label for="password">Password</label>
      <input type="password" placeholder="Password" id="password">
      <div class="social">
        <div class="go"><i class="fa-brands fa-google"></i></div>
        <div class="fb"><i class="fa-brands fa-facebook"></i></div>
      </div>
    </div>

    -->


  `,
  styleUrls: ['./home.component.css']
})
export class HomeComponent {
  showPopup = true;
  //<app-housing-location *ngFor="let housingLocation of filteredLocationList" [housingLocation]="housingLocation"></app-housing-location>

  housingLocationList: HousingLocation[] = [];
  housingService: HousingService = inject(HousingService);
  filteredLocationList: HousingLocation[] = [];

  constructor() {
    this.housingLocationList = this.housingService.housingLocationList;
    this.filteredLocationList = this.housingLocationList;
  }


  filterResults(text: string) {
    if (!text) {
      this.filteredLocationList = this.housingLocationList;
    }

    this.filteredLocationList = this.housingLocationList.filter(
      housingLocation => housingLocation?.name.toLowerCase().includes(text.toLowerCase())
    );
  }

  handleConsent(consent: boolean) {
    this.showPopup = false;
    if (consent) {
      console.log('O usuário deu consentimento.');
      // Adicione o código para lidar com o consentimento aqui
    } else {
      console.log('O usuário recusou o consentimento.');
      // Adicione o código para lidar com a recusa aqui
    }
  }

}
