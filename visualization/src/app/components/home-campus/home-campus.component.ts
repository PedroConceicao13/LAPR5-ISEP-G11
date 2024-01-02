import {Router, RouterLink} from "@angular/router";
import {CommonModule} from "@angular/common";
import {Component} from "@angular/core";
import {Role} from "../../model/Role";

@Component({
  selector: 'app-home-campus',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: 'home-campus.component.html',
  styleUrls: ['./home-campus.component.scss']
})
export class HomeCampusComponent {
  user: any;
  admin: boolean = false;

  constructor(private router: Router) {
    let user = JSON.parse(localStorage.getItem('user') as string);
    if (user === null || (user?.role !== Role.CAMPUS_MANAGER && user?.role !== Role.ADMIN)) this.router.navigate(['/']);

    if (user?.role === Role.ADMIN) this.admin = true;

    this.user = user;
  }
}
