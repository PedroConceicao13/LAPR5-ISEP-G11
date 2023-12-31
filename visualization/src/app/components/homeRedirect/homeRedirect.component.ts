import {Router, RouterLink} from "@angular/router";
import {CommonModule} from "@angular/common";
import {Component} from "@angular/core";
import {AuthService} from "@auth0/auth0-angular";
import {UserService} from "../../service/user-service.service";

@Component({
  selector: 'app-homeRedirect',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: 'homeRedirect.component.html',
  styleUrls: ['./homeRedirect.component.scss']
})
export class HomeRedirectComponent {
  authService: AuthService;
  userService: UserService;
  router: Router;
  user: any;

  constructor(authService: AuthService, userService: UserService, router: Router) {
    this.authService = authService;
    this.userService = userService;
    this.router = router;
  }

  ngOnInit() {
    this.authService.idTokenClaims$.subscribe((claims) => {
      if (claims) localStorage.setItem('token', claims.__raw)

      this.userService.profile().then((profile) => {
        this.user = {
          ...this.user,
          ...profile
        }
        localStorage.setItem('user', JSON.stringify(this.user));

        if (this.user.role === "Administrator") {
          this.router.navigate(['/homeAdmin']);
        } else {
          this.router.navigate(['/home']);
        }
      }).catch((err) => {
        console.log(err);
        this.router.navigate(['/']);
      });
    }, (err) => {
      console.log(err);
      this.router.navigate(['/']);
    });

    this.authService.user$.subscribe((user) => {
      this.user = user;
    })
  }
}
