import {Router, RouterLink} from "@angular/router";
import {CommonModule} from "@angular/common";
import {Component} from "@angular/core";
import {UserService} from "../../service/user-service.service";
import {SignupRequest} from "../../model/signupRequest";

@Component({
  selector: 'app-evaluate_requests',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: 'evaluate-requests.component.html',
  styleUrls: ['./evaluate-requests.component.scss']
})
export class EvaluateRequestsComponent {
  // Error box variables
  showError: boolean = false;
  errorText: string = "Error: Something went wrong!";
  // Success box variables
  showSuccess: boolean = false;
  successText: string = "Success!";

  router: Router;
  userService: UserService;

  requests: SignupRequest[] = [];
  evaluating: string = "";
  noData: boolean = false;

  constructor(userService: UserService, router: Router) {
    this.userService = userService;
    this.router = router;
    this.getSignupRequests();
  }

  getSignupRequests() {
    this.userService.getSignupRequests().then(
      (requests: any[]) => {
        if (requests.length === 0) this.noData = true;
        this.requests = requests;
      }
    ).catch(() => {
      this.showErrorMessage("Connection with the server failed!");
    })
  }

  evaluate() {
    if (this.evaluating === "") console.log("Don't be like that...");

    const email = this.evaluating;
    const reason = (document.getElementById("reason") as HTMLInputElement).value;
    const evaluation = (document.getElementById("evaluation") as HTMLInputElement).value;

    if (!reason || !evaluation || reason.trim() === "" || evaluation.trim() === "") {
      this.showErrorMessage("Please fill in all the fields!");
      return;
    }

    this.userService.evaluateRequest(email, reason, evaluation)
      .then((value) => {
        this.showSuccessMessage(`Request ${value.status.toLowerCase()} successfully!`);
        this.getSignupRequests();
        this.evaluating = "";
      }).catch((err) => {
        this.getSignupRequests();
        this.showErrorMessage(err);
      }
    )
  }

  showErrorMessage(message: string) {
    this.errorText = message;
    this.showError = true;

    setTimeout(() => {
      this.showError = false;
    }, 2000);
  }

  showSuccessMessage(message: string) {
    this.successText = message;
    this.showSuccess = true;

    setTimeout(() => {
      this.showSuccess = false;
    }, 2000);
  }
}
