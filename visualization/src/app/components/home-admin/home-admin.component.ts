import {Router, RouterLink} from "@angular/router";
import {CommonModule} from "@angular/common";
import {Component} from "@angular/core";

@Component({
  selector: 'app-home-admin',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: 'home-admin.component.html',
  styleUrls: ['./home-admin.component.scss']
})
export class HomeAdminComponent {
  user: any;

  constructor(private router: Router) {
    const user = localStorage.getItem('user');
    if (user === null) this.router.navigate(['/']);

    this.user = JSON.parse(user as string);
  }
}
