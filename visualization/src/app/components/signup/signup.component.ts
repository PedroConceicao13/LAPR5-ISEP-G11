import {Component} from "@angular/core";
import {Router, RouterLink} from "@angular/router";
import {UserService} from "../../service/user-service.service";
import {CommonModule} from "@angular/common";
import {ConsentPopupComponent} from "./consentPopup.component";

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [CommonModule, RouterLink, ConsentPopupComponent],
  templateUrl: 'signup.component.html',
  styleUrls: ['../../../styles.css', './signup.component.scss']
})
export class SignupComponent {
  passwordInfoVisible: boolean = false;
  consentGiven = false;
  // Error box variables
  showError: boolean = false;
  errorText: string = "Error: Something went wrong!";
  // Success box variables
  showSuccess: boolean = false;

  router: Router;
  userService: UserService;

  constructor(userService: UserService, router: Router) {
    this.userService = userService;
    this.router = router;
  }

  showPasswordInfo() {
    this.passwordInfoVisible = true;
  }

  hidePasswordInfo() {
    this.passwordInfoVisible = false;
  }

  onConsentGiven(given: boolean) {
    this.consentGiven = given;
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
    const nif = values[6].value;

    if (!firstName || !lastName || !email || !phone || !password || !passwordConfirm || !nif) {
      this.showErrorMessage('All fields must be filled in!');
      return;
    }

    if (password !== passwordConfirm) {
      this.showErrorMessage('Passwords do not match!');
      return;
    }

    this.userService.signup(firstName, lastName, email, phone, password, nif).then(
      () => {
        this.showSuccess = true;
        setTimeout(() => {
          this.router.navigate(["/login"]);
        }, 2000);
      }
    ).catch((err: any) => {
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
