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

  editing: boolean = false;
  showError: boolean = false;
  errorText: string = "Error: Something went wrong!";
  // Success box variables
  showSuccess: boolean = false;

  // User info
  user: User | undefined;

  // Download url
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

  edit() {
    const firstName = ((document.getElementById('firstName') as HTMLInputElement)?.value ?? '').trim() || undefined;
    const lastName = ((document.getElementById('lastName') as HTMLInputElement)?.value ?? '').trim() || undefined;
    const phone = ((document.getElementById('phone') as HTMLInputElement)?.value ?? '').trim() || undefined;
    const nif = ((document.getElementById('nif') as HTMLInputElement)?.value ?? '').trim() || undefined;

    if (!firstName && !lastName && !phone && !nif) {
      this.showErrorMessage("At least one field must be filled in");
      return;
    }

    this.userService.edit(firstName, lastName, phone, nif)
      .then(() => {
        this.toggleEditState();
        this.ngOnInit(); // reload user info
        this.showSuccessMessage();
      })
      .catch((error: any) => {
        this.showErrorMessage(error);
      });
  }

  toggleEditState() {
    this.editing = !this.editing;
  }

  showErrorMessage(message: string) {
    this.errorText = message;
    this.showError = true;

    setTimeout(() => {
      this.showError = false;
    }, 3000);
  }

  showSuccessMessage() {
    this.showSuccess = true;

    setTimeout(() => {
      this.showSuccess = false;
    }, 3000);
  }
}
