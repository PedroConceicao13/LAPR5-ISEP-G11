import { Component } from "@angular/core";
import { CommonModule } from "@angular/common";
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
      <nav>
          <a href="/home">Welcome</a>
          <img src="../../../assets/isepinho.png" alt="ISEP" class="isep">
      </nav>
      <div class="background">
          <div class="shape"></div>
          <div class="shape"></div>
          <img src="../../../assets/pngimg.com%20-%20robot_PNG82.png" alt="ROBOT" class="robot_style">
      </div>
      <div class="form" onclick='onclick'>
          <h2>RobDroneGo</h2>
          <h3>Login Here</h3>

          <label for="username">Email</label>
          <input type="text" placeholder="Email" id="username" (keydown.enter)='onclick()'>

          <label for="password">Password</label>
          <input type="password" placeholder="Password" id="password" (keydown.enter)='onclick()'>
          <button (click)="onclick()">Log In</button>
          <button data-cy=signup-button (click)="onSignupClick()">Sign Up</button>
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
    const id = document.getElementsByTagName("input")[0].value;
    const password = document.getElementsByTagName("input")[1].value;
    console.log(id, " - ", password)

    if (id == "admin" && password == "admin"){
      window.location.href = "/home";

    } else if(id == "fleetadm" && password == "fleetadm"){
      window.location.href = "/homeFleet";
    } else {
      alert("Login Failed");
    }
  }
  onSignupClick() {
    window.location.href = "/signup";
  }
}
