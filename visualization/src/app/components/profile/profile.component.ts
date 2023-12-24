import {Router, RouterLink} from "@angular/router";
import {CommonModule} from "@angular/common";
import {Component} from "@angular/core";
import {UserService} from "../../service/user-service.service";
import {User} from "../../model/user";

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: 'profile.component.html',
  styleUrls: ['./profile.component.scss']
})
export class ProfileComponent {
  userService: UserService;
  router: Router;

  // User info
  user: User | undefined;

  constructor(userService: UserService, router: Router) {
    this.userService = userService;
    this.router = router;
  }

  ngOnInit() {
    this.userService.profile()
      .then((user: User) => {
        this.user = user;
      })
      .catch((error: any) => {
        console.log(error);
      });
  }

  logout() {
    this.userService.logout();
    this.router.navigate(['/']);
  }
}
