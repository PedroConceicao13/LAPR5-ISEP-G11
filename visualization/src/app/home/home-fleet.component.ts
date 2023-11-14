import { Component,inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HousingLocationComponent } from '../housing-location/housing-location.component';
import { HousingLocation } from '../houselocation';
import { HousingService } from '../housing.service';
import {RouterLink} from '@angular/router';
@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, HousingLocationComponent, RouterLink],
  template: `
    <nav>
      <a [routerLink]="['/homeFleet']">
        <i class="fa fa-home" aria-hidden="true"></i> Home
      </a>
      <a [routerLink]="['/aboutus']" data-item="AboutUs">About Us</a>
      <a [routerLink]="['/']" data-item="Fleet">Fleet</a>
      <a [routerLink]="['/robotType']" data-item="RobotType">Robot Type</a>
      <a [routerLink]="['/robot']" data-item="Robot">Robot</a>
      <img src="assets/isepinho.png" alt="ISEP" class="isep">
      <div class="logout">
        <a [routerLink]="['/']">
          <i class="fa fa-sign-out" aria-hidden="true"></i> Logout
        </a>
      </div>
    </nav>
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
export class HomeFleetComponent {

  //<app-housing-location *ngFor="let housingLocation of filteredLocationList" [housingLocation]="housingLocation"></app-housing-location>

  constructor() {
  }


}
