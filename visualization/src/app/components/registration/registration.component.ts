import {Component} from "@angular/core";
import {CommonModule} from "@angular/common";
import {Router, RouterLink} from "@angular/router";
import {UserService} from "../../service/user-service.service";
import {User} from "../../model/user";

@Component({
  selector: 'app-registration',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: 'registration.component.html',
  styleUrls: ["../../../styles.css", "./registration.component.scss"]
})
export class RegistrationComponent {
  // Error box variables
  showError: boolean = false;
  errorText: string = "Error: Something went wrong!";
  // Success box variables
  showSuccess: boolean = false;

  router: Router;
  userService: UserService;
  availableRoles: [string, string][] = [];

  constructor(userService: UserService, router: Router) {
    this.userService = userService;
    this.router = router;
    this.getRoles();
  }

  getRoles() {
    this.userService.getRoles().then(
      (roles: [string, string][]) => {
        this.availableRoles = roles;
      }
    ).catch((err: any) => {
      this.showErrorMessage(err);
    });
  }

  submit() {
    // get the values from the form
    const values = document.getElementsByTagName('input');

    const firstName = values[0].value;
    const lastName = values[1].value;
    const email = values[2].value;
    const phone = values[3].value;
    const password = values[4].value;
    const passwordConfirm = values[5].value;
    const role = document.getElementsByTagName('select')[0].value;

    if (!firstName || !lastName || !email || !phone || !password || !passwordConfirm || !role) {
      this.showErrorMessage('All fields must be filled in!');
      return;
    }

    if (password !== passwordConfirm) {
      this.showErrorMessage('Passwords do not match!');
      return;
    }

    const user: User = {
      firstName,
      lastName,
      email,
      phone,
      password,
      role
    };

    this.userService.registerUser(user)
      .then(() => {
        this.showSuccess = true;
        setTimeout(() => {
          this.router.navigate(["/login"]);
        }, 2000);
      })
      .catch((err: any) => {
        this.showErrorMessage(err);
      });
  }

  showErrorMessage(message: string) {
    this.errorText = message;
    this.showError = true;

    setTimeout(() => {
      this.hideError();
    }, 2000);
  }

  hideError() {
    this.showError = false;
  }
}
