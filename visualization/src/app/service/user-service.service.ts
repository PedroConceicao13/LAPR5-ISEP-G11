import {Injectable} from "@angular/core";
import UserRoute from "../routes/user-route";
import {User} from "../model/user";
import {AuthService} from "@auth0/auth0-angular";
import {DomSanitizer} from "@angular/platform-browser";

@Injectable({
  providedIn: "root"
})
export class UserService {
  private sanitizer: DomSanitizer;
  private route: UserRoute;
  private auth: AuthService;

  constructor(auth: AuthService, route: UserRoute, sanitizer: DomSanitizer) {
    this.sanitizer = sanitizer;
    this.route = route;
    this.auth = auth;
  }

  registerUser(user: User) {
    return new Promise((resolve, reject) => {
      this.registerUserData(user)
        .then(() => {
          this.registerUserAuth(user.email, user.password)
            .then((response: any) => {
              resolve(response);
            })
            .catch((err: any) => {
              reject(err);
            });
        })
        .catch((err: any) => {
          reject(err);
        });
    });
  }

  private registerUserData(user: User) {
    return this.route.registerUserData(JSON.stringify({...user}));
  }

  private registerUserAuth(email: string, password: string) {
    return this.route.registerUserAuth(email, password);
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

  login() {
    this.auth.loginWithRedirect({
      appState: {
        target: '/redirect'
      }
    });
  }

  logout() {
    const token = localStorage.getItem('token');
    if (!token) return;

    localStorage.removeItem('token');
  }

  profile() {
    return this.route.profile();
  }

  generateDownloadUrl(data: any) {
    const blob = new Blob([JSON.stringify(data)], {type: 'text/json'});
    const url = window.URL.createObjectURL(blob);
    return this.sanitizer.bypassSecurityTrustUrl(url);
  }

  deleteAccount() {
    return this.route.deleteAccount();
  }

  edit(firstName: string | undefined, lastName: string | undefined, phone: string | undefined, nif: string | undefined) {
    const jsonMessage = JSON.stringify({
      firstName,
      lastName,
      phone,
      nif
    });
    return this.route.edit(jsonMessage);
  }

  getSignupRequests() {
    return this.route.getSignupRequests();
  }

  evaluateRequest(email: string, reason: string, status: string) {
    const jsonMessage = JSON.stringify({
      email,
      reason,
      status
    });

    return this.route.evaluateRequest(jsonMessage);
  }
}
