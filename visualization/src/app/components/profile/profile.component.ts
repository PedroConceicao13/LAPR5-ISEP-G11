import {Router, RouterLink} from "@angular/router";
import {CommonModule} from "@angular/common";
import {Component} from "@angular/core";
import {UserService} from "../../service/user-service.service";
import {User} from "../../model/user";
import {DomSanitizer, SafeUrl} from "@angular/platform-browser";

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
  sanitizer: DomSanitizer;

  // User info
  user: User | undefined;

  downloadUrl: SafeUrl | undefined;

  constructor(userService: UserService, router: Router, sanitizer: DomSanitizer) {
    this.userService = userService;
    this.router = router;
    this.sanitizer = sanitizer;
  }

  ngOnInit() {
    this.userService.profile()
      .then((user: User) => {
        this.user = user;
        this.downloadUrl = this.userService.generateDownloadUrl(this.user);
      })
      .catch((error: any) => {
        console.log(error);
      });
  }

  logout() {
    this.userService.logout();
    this.router.navigate(['/']);
  }

  deleteAccount() {
    this.userService.deleteAccount()
      .then(() => {
        this.logout();
      })
      .catch((error: any) => {
        console.log(error);
      });
  }
}
