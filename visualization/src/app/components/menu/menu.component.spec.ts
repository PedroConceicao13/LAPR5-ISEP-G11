import {TestBed} from "@angular/core/testing";
import {Router} from "@angular/router";
import {MenuComponent} from "./menu.component";
import {UserService} from "../../service/user-service.service";
import UserRoute from "../../routes/user-route";
import {AuthService} from "@auth0/auth0-angular";

describe("MenuComponent", () => {
  let component: MenuComponent;
  let userService: UserService;
  let router: Router;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      providers: [
        UserService,
        UserRoute,
        {
          provide: Router,
          useValue: {
            navigate: jasmine.createSpy('navigate')
          }
        },
        {
          provide: AuthService,
          useValue: {
            loginWithRedirect: jasmine.createSpy('loginWithRedirect')
          }
        }
      ]
    }).compileComponents();

    router = TestBed.inject(Router);
    userService = TestBed.inject(UserService);
    component = new MenuComponent(router, userService);
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  })

  it("should call login", () => {
    spyOn(userService, 'login');
    component.login();
    expect(userService.login).toHaveBeenCalled();
  });

  it("should call signup", () => {
    component.signup();
    expect(router.navigate).toHaveBeenCalledWith(['/signup']);
  });
});
