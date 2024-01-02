import {Router, RouterLink} from "@angular/router";
import {CommonModule} from "@angular/common";
import {Component} from "@angular/core";
import {Role} from "../../model/Role";

@Component({
  selector: 'app-home-admin',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: 'home-admin.component.html',
  styleUrls: ['./home-admin.component.scss']
})
export class HomeAdminComponent {
  user: any;

  constructor(router: Router) {
    let user = JSON.parse(localStorage.getItem('user') as string);
    if (user === null || user?.role !== Role.ADMIN) router.navigate(['/']);

    this.user = user;
  }
}
