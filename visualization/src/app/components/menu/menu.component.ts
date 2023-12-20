import { Component } from "@angular/core";
import { AuthService } from "@auth0/auth0-angular";

@Component({
  selector: 'app-menu',
  templateUrl: './menu.component.html',
  styleUrls: ['./menu.component.scss']
})
export class MenuComponent {
  constructor(public authService: AuthService) {
  }

  login() {
    this.authService.loginWithRedirect({
      appState: {
        target: '/home'
      }
    });
  }
}
