import {TestBed} from "@angular/core/testing";
import {UserService} from "./user-service.service";
import UserRoute from "../routes/user-route";
import {AuthService} from "@auth0/auth0-angular";
import {User} from "../model/user";

describe('UserService', () => {
  let service: UserService;
  let userRouteSpy: jasmine.SpyObj<UserRoute>;
  let auth: jasmine.SpyObj<AuthService>;

  beforeEach(() => {
    const spy = jasmine.createSpyObj('UserRoute', ['login', 'logout', 'signup', 'profile', 'getRoles', 'registerUser', 'registerUserAuth', 'registerUserData']);

    TestBed.configureTestingModule({
      providers: [
        UserService,
        {
          provide: UserRoute,
          useValue: spy
        },
        {
          provide: AuthService,
          useValue: {
            loginWithRedirect: () => {}
          }
        }
      ]
    });

    auth = TestBed.inject(AuthService) as jasmine.SpyObj<AuthService>;
    userRouteSpy = TestBed.inject(UserRoute) as jasmine.SpyObj<UserRoute>;
    service = TestBed.inject(UserService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should call loginWithRedirect on AuthService when login is called', () => {
    const loginWithRedirectSpy = spyOn(auth, 'loginWithRedirect');
    service.login();
    expect(loginWithRedirectSpy).toHaveBeenCalled();
  });

  it('should call logout on AuthService when logout is called', () => {
    const logoutSpy = spyOn(localStorage, 'getItem');
    service.logout();
    expect(logoutSpy).toHaveBeenCalled();
  });

  it('should call signup on UserRoute when signup is called', () => {
    const expectedData = '{"firstName":"firstName","lastName":"lastName","email":"email","phone":"phone","nif":"nif","password":"password"}';
    service.signup('firstName', 'lastName', 'email', 'phone', 'password', 'nif');
    expect(userRouteSpy.signup).toHaveBeenCalledWith(expectedData);
  });

  it('should call profile on UserRoute when profile is called', () => {
    service.profile();
    expect(userRouteSpy.profile).toHaveBeenCalled();
  });

  it('should call getRoles on UserRoute when getRoles is called', () => {
    service.getRoles();
    expect(userRouteSpy.getRoles).toHaveBeenCalled();
  });

  it('should call registerUserAuth on UserRoute when registerUserAuth is called', async () => {
    const userData = {
      firstName: "firstName",
      lastName: "lastName",
      email: "email@isep.ipp.pt",
      phone: "912345678",
      password: "password",
      role: "ADMIN",
    } as User

    userRouteSpy.registerUserData.and.returnValue(Promise.resolve());
    userRouteSpy.registerUserAuth.and.returnValue(Promise.resolve());

    await expectAsync(service.registerUser(userData)).toBeResolved();
    expect(userRouteSpy.registerUserData).toHaveBeenCalledWith(JSON.stringify(userData));
    expect(userRouteSpy.registerUserAuth).toHaveBeenCalledWith(userData.email, userData.password);
  });
});
