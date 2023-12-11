import { Component } from "@angular/core";
import { CommonModule } from "@angular/common";
import { RouterLink } from "@angular/router";

@Component({
  selector: "app-about-us",
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
      <nav>
          <a [routerLink]="['/home']">
              <i class="fa fa-home" aria-hidden="true"></i> Home
          </a>
          <img src="../../../assets/isepinho.png" alt="ISEP" class="isep">
          <div class="logout">
              <a [routerLink]="['/']">
                  <i class="fa fa-sign-out" aria-hidden="true"></i> Logout
              </a>
          </div>
      </nav>
      <div class="form" onclick="onclick">
          <h2>Workin'Progress</h2>

          <p class="description">
              Group 11
          </p>

          <h3>Our Team</h3>

          <div class="team-members">

              <div class="team-member">
                  <img src="../../../assets/mari.jpg" alt="Fourth Member" class="team-photo">
                  <p class="member-name">Marisa Cunha</p>
              </div>

              <div class="team-member">
                  <img src="../../../assets/marques.jpg" alt="John Doe" class="team-photo">
                  <p class="member-name">Paulo Marques</p>
              </div>

              <div class="team-member">
                  <img src="../../../assets/mendes.jpg" alt="Jane Smith" class="team-photo">
                  <p class="member-name">Paulo Mendes</p>
              </div>

              <div class="team-member">
                  <img src="../../../assets/pedro.jpg" alt="Another Person" class="team-photo">
                  <p class="member-name">Pedro Conceição</p>
              </div>
          </div>
      </div>



  `,
  styleUrls: ["aboutUs.component.css"]

})

export class AboutUsComponent {

  constructor() {
  }
}
