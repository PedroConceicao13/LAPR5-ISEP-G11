import { Component } from "@angular/core";
import { CommonModule } from "@angular/common";
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <nav>
      <a href="#menu">Welcome</a>
      <a [routerLink]="['/aboutus']" data-item='AboutUs'>About Us</a>
      <img src="assets/isepinho.svg" alt="ISEP" class="isep">
    </nav>
    <div class="background">
      <div class="shape"></div>
      <div class="shape"></div>
      <img src="assets/pngimg.com - robot_PNG82.png" alt="ROBOT" class="robot_style">
    </div>
    <div class="form" onclick='onclick'>
      <h2>RobDroneGo</h2>
      <h3>Login Here</h3>

      <label for="username">Username</label>
      <input type="text" placeholder="Email or Phone" id="username" (keydown.enter)='onclick()'>

      <label for="password">Password</label>
      <input type="password" placeholder="Password" id="password" (keydown.enter)='onclick()'>
      <button (click)="onclick()">Log In</button>
      <div class="social">
        <div class="go"><i class="fa-brands fa-google"></i></div>
        <div class="fb"><i class="fa-brands fa-facebook"></i></div>
      </div>
    </div>

  `,
  styleUrls: ['./login.component.css']
})

export class LoginComponent {
  constructor() { }

  onclick() {
    if (document.getElementsByTagName("input")[0].value == "admin" &&
      document.getElementsByTagName("input")[1].value == "admin"){
      window.location.href = "/home";

    } else if(document.getElementsByTagName("input")[0].value == "fleetadm" &&
      document.getElementsByTagName("input")[1].value == "fleetadm"){
      window.location.href = "/homeFleet";
    } else {
      alert("Login Failed");
    }
  }
}
