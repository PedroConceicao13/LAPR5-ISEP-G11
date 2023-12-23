import {Component} from "@angular/core";
import {Router} from "@angular/router";
import {UserService} from "../../service/user-service.service";

@Component({
  selector: 'app-menu',
  templateUrl: './menu.component.html',
  styleUrls: ['../../../styles.css', './menu.component.scss']
})
export class MenuComponent {
  router: Router;
  userService: UserService;

  constructor(router: Router, userService: UserService) {
    this.router = router;
    this.userService = userService;
  }

  login() {
    this.userService.login();
  }

  signup() {
    this.router.navigate(['/signup']);
  }
}
