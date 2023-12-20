import { Component,inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HousingLocationComponent } from '../housing-location/housing-location.component';
import { HousingLocation } from '../../houselocation';
import { HousingService } from '../../housing.service';
import {RouterLink} from '@angular/router';
import {ConsentPopupComponent} from "./consentPopup.component";
import { AuthService } from "@auth0/auth0-angular";
import { switchMap, tap } from "rxjs";
import { UserService } from "../../service/user-service.service";

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, HousingLocationComponent, RouterLink, ConsentPopupComponent],
  templateUrl: 'home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {
  user : any;

  showPopup = true;
  //<app-housing-location *ngFor="let housingLocation of filteredLocationList" [housingLocation]="housingLocation"></app-housing-location>

  housingLocationList: HousingLocation[] = [];
  housingService: HousingService = inject(HousingService);
  filteredLocationList: HousingLocation[] = [];

  constructor(public authService: AuthService) {
    this.housingLocationList = this.housingService.housingLocationList;
    this.filteredLocationList = this.housingLocationList;
  }

  ngOnInit() {
    this.authService.idTokenClaims$
      .pipe(
        tap((token) => {
          if (token) {
            localStorage.setItem('token', JSON.stringify(token));
          }
        }),
        switchMap(() => this.authService.user$)
      )
      .subscribe({
        next: (user) => {
          this.user = user
        },
        error: (error) => console.log('Error:', error)
      });
  }

  filterResults(text: string) {
    if (!text) {
      this.filteredLocationList = this.housingLocationList;
    }

    this.filteredLocationList = this.housingLocationList.filter(
      housingLocation => housingLocation?.name.toLowerCase().includes(text.toLowerCase())
    );
  }

  handleConsent(consent: boolean) {
    this.showPopup = false;
    if (consent) {
      console.log('O usuário deu consentimento.');
      // Adicione o código para lidar com o consentimento aqui
    } else {
      console.log('O usuário recusou o consentimento.');
      // Adicione o código para lidar com a recusa aqui
    }
  }
}
