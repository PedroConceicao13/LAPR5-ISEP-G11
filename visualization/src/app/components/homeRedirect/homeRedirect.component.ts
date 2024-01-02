import {Router, RouterLink} from "@angular/router";
import {CommonModule} from "@angular/common";
import {Component} from "@angular/core";
import {AuthService} from "@auth0/auth0-angular";
import {UserService} from "../../service/user-service.service";
import {Role} from "../../model/Role";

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

        switch (this.user.role) {
          case Role.ADMIN:
            this.router.navigate(['/homeAdmin']);
            break;
          case Role.CAMPUS_MANAGER:
            this.router.navigate(['/homeCampus']);
            break;
          case Role.FLEET_MANAGER:
            this.router.navigate(['/homeFleet']);
            break;
          case Role.TASK_MANAGER:
            this.router.navigate(['/homeTask']);
            break;
          default:
            this.router.navigate(['/home']);
            break;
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
