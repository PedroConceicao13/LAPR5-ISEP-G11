import {Component, inject} from '@angular/core';
import {CommonModule} from '@angular/common';
import {HousingLocationComponent} from '../housing-location/housing-location.component';
import {HousingLocation} from '../../houselocation';
import {HousingService} from '../../housing.service';
import {RouterLink} from '@angular/router';
import {AuthService} from "@auth0/auth0-angular";
import {UserService} from "../../service/user-service.service";

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, HousingLocationComponent, RouterLink],
  templateUrl: 'home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {
  authService: AuthService;
  userService: UserService;
  user : any;

  housingLocationList: HousingLocation[] = [];
  housingService: HousingService = inject(HousingService);
  filteredLocationList: HousingLocation[] = [];

  constructor(authService: AuthService, userService: UserService) {
    this.housingLocationList = this.housingService.housingLocationList;
    this.filteredLocationList = this.housingLocationList;

    this.authService = authService;
    this.userService = userService;
  }

  ngOnInit() {
    this.authService.user$.subscribe((user) => {
      this.user = user;
      console.log('Logged-in user: ', user);
    });
  }

  login() {
    this.userService.login();
  }
}
