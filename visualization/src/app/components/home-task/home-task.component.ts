import {Router, RouterLink} from "@angular/router";
import {CommonModule} from "@angular/common";
import {Component} from "@angular/core";
import {Role} from "../../model/Role";

@Component({
  selector: 'app-home-task',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: 'home-task.component.html',
  styleUrls: ['./home-task.component.scss']
})
export class HomeTaskComponent {
  user: any;
  admin: boolean = false;

  constructor(private router: Router) {
    let user = JSON.parse(localStorage.getItem('user') as string);
    if (user === null || (user?.role !== Role.TASK_MANAGER && user?.role !== Role.ADMIN)) this.router.navigate(['/']);

    if (user?.role === Role.ADMIN) this.admin = true;

    this.user = user;
  }
}
