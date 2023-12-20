// app.module.ts
import { NgModule } from "@angular/core";
import { BrowserModule } from "@angular/platform-browser";
import { RouterModule } from "@angular/router";
import { AppComponent } from "./app.component";
import routes from "./routes";
import { FloorLoadMapComponent } from "./components/floor/floor-load-map/floor-load-map.component";
import { AuthModule } from "@auth0/auth0-angular";
import { AuthInterceptor } from "./routes/core/auth_interceptor";
import { HTTP_INTERCEPTORS } from "@angular/common/http";
import { MenuComponent } from "./components/menu/menu.component";

@NgModule({
  declarations: [
    FloorLoadMapComponent,
    MenuComponent
  ],
  imports: [
    BrowserModule,
    RouterModule.forRoot(routes),
    AuthModule.forRoot({
      domain: "dev-5ftvd0oxhbm7r5lu.us.auth0.com",
      clientId: "ByXDMPJRnf34rpvPJe8KTD9cVlVlgxne",
      authorizationParams: {
        redirect_uri: "http://localhost:4200/home"
      }
    })
  ],
  bootstrap: [AppComponent],
  providers: [ { provide: HTTP_INTERCEPTORS, useClass: AuthInterceptor, multi: true } ]
})
export class AppModule {
}
