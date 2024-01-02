import {Component} from '@angular/core';
import {CommonModule} from '@angular/common';
import {HousingLocationComponent} from '../housing-location/housing-location.component';
import {RouterLink} from '@angular/router';
import {UserService} from "../../service/user-service.service";

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, HousingLocationComponent, RouterLink],
  templateUrl: 'home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {
  userService: UserService;
  user: any;

  constructor(userService: UserService) {
    this.user = localStorage.getItem('user');
    this.userService = userService;
  }

  login() {
    this.userService.login();
  }
}
