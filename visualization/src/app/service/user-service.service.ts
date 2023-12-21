import { Injectable } from "@angular/core";
import UserRoute from "../routes/user-route";
import { User } from "../model/user";
import { AuthService } from "@auth0/auth0-angular";

@Injectable({
  providedIn: "root"
})
export class UserService {
  private route: UserRoute;
  private auth: AuthService;

  constructor(auth: AuthService) {
    this.route = new UserRoute();
    this.auth = auth;
  }

  registerUser(user: User) {
    const jsonMessage = JSON.stringify({
      ...user
    });

    return this.route.registerUser(jsonMessage);
  }

  getRoles() {
    return this.route.getRoles();
  }

  signup(firstName: string, lastName: string, email: string, phone: string, password: string, nif: string) {
    const jsonMessage = JSON.stringify({
      firstName,
      lastName,
      email,
      phone,
      nif,
      password
    });

    return this.route.signup(jsonMessage);
  }

  // login(email: string, password: string) {
  //   const jsonMessage = JSON.stringify({
  //     email,
  //     password
  //   });
  //
  //   return this.route.login(jsonMessage);
  // }

  login() {
    this.auth.loginWithRedirect({
      appState: {
        target: '/home'
      }
    });
  }
}
