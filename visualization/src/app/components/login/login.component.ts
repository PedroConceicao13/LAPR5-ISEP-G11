import { Component } from "@angular/core";
import { CommonModule } from "@angular/common";
import { Router, RouterLink } from "@angular/router";
import { UserService } from "../../service/user-service.service";

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './login.component.html',
  styleUrls: ['../../../styles.css', './login.component.css']
})

export class LoginComponent {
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

  onclick() {
    const id = document.getElementsByTagName("input")[0].value;
    const password = document.getElementsByTagName("input")[1].value;

    if (!id || !password) {
      this.showErrorMessage("All fields must be filled in!")
      return;
    }

    // this.userService.login(id, password)
    //   .then(() => {
    //     this.showSuccess = true;
    //     setTimeout(() => {
    //       this.router.navigate(["/"])
    //     }, 2000)
    //   })
    //   .catch((err: any) => {
    //     this.showErrorMessage(err);
    //   })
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

  onSignupClick() {
    window.location.href = "/signup";
  }
}
