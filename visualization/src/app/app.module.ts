// app.module.ts
import {NgModule} from "@angular/core";
import {BrowserModule} from "@angular/platform-browser";
import {RouterModule} from "@angular/router";
import {AppComponent} from "./app.component";
import routes from "./routes";
import {AuthModule} from "@auth0/auth0-angular";
import {MenuComponent} from "./components/menu/menu.component";

@NgModule({
  declarations: [
    MenuComponent,
  ],
  imports: [
    BrowserModule,
    RouterModule.forRoot(routes),
    AuthModule.forRoot({
      domain: "dev-5ftvd0oxhbm7r5lu.us.auth0.com",
      clientId: "ByXDMPJRnf34rpvPJe8KTD9cVlVlgxne",
      authorizationParams: {
        redirect_uri: "http://localhost:4200/redirect"
      }
    })
  ],
  bootstrap: [AppComponent],
  providers: []
})
export class AppModule {
}
