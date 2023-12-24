import { Component } from '@angular/core'
import { HomeComponent } from './components/home/home.component';
import {RouterModule } from '@angular/router'
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    HomeComponent,
    RouterModule,
  ],
  template: `
    <main>
        <router-outlet>
        </router-outlet>
    </main>
  `,
  styleUrls: ['./app.component.scss'],
})


export class AppComponent {
  title = 'home';
}
