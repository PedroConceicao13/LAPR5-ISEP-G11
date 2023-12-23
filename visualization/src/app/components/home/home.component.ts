import {Component} from '@angular/core';
import {CommonModule} from '@angular/common';
import {HousingLocationComponent} from '../housing-location/housing-location.component';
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
  user: any;

  constructor(authService: AuthService, userService: UserService) {
    this.authService = authService;
    this.userService = userService;
  }

  ngOnInit() {
    this.authService.idTokenClaims$.subscribe((claims) => {
      if (claims) localStorage.setItem('token', claims.__raw)

      this.userService.profile().then((profile) => {
        console.log(profile);
        this.user = {
          ...this.user,
          ...profile
        }
      }).catch((err) => {
        console.log(err);
      });
    });

    this.authService.user$.subscribe((user) => {
      this.user = user;
    })
  }

  login() {
    this.userService.login();
  }
}
