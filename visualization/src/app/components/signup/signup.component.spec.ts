import {SignupComponent} from "./signup.component";
import {UserService} from "../../service/user-service.service";
import {Router} from "@angular/router";
import {TestBed} from "@angular/core/testing";
import UserRoute from "../../routes/user-route";
import {AuthService} from "@auth0/auth0-angular";

describe("signupComponent", () => {
  let component: SignupComponent;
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

    userService = TestBed.inject(UserService);
    router = TestBed.inject(Router);
    component = new SignupComponent(userService, router);
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  })

  it("should call signup", () => {
    const mockElements = {
      0: {value: 'firstName'} as HTMLInputElement,
      1: {value: 'lastName'} as HTMLInputElement,
      2: {value: 'email'} as HTMLInputElement,
      3: {value: 'phone'} as HTMLInputElement,
      4: {value: 'password'} as HTMLInputElement,
      5: {value: 'password'} as HTMLInputElement,
      6: {value: 'nif'} as HTMLInputElement,
      length: 7
    };

    const getElementsByTagNameSpy = spyOn(document, 'getElementsByTagName');
    getElementsByTagNameSpy.withArgs('input').and.returnValue(mockElements as any);
    spyOn(userService, 'signup').and.callThrough();

    component.submit();
    expect(userService.signup).toHaveBeenCalled();
  })

  it("should not call signup if password and confirm password are different", () => {
    const mockElements = {
      0: {value: 'firstName'} as HTMLInputElement,
      1: {value: 'lastName'} as HTMLInputElement,
      2: {value: 'email'} as HTMLInputElement,
      3: {value: 'phone'} as HTMLInputElement,
      4: {value: 'password'} as HTMLInputElement,
      5: {value: 'different'} as HTMLInputElement,
      6: {value: 'nif'} as HTMLInputElement,
      length: 7
    };

    const getElementsByTagNameSpy = spyOn(document, 'getElementsByTagName');
    getElementsByTagNameSpy.withArgs('input').and.returnValue(mockElements as any);
    spyOn(userService, 'signup').and.callThrough();

    component.submit();
    expect(userService.signup).not.toHaveBeenCalled();
  })

  it('should show the password info', function () {
    component.showPasswordInfo();
    expect(component.passwordInfoVisible).toBeTrue();
  });

  it('should hide the password info', function () {
    component.hidePasswordInfo();
    expect(component.passwordInfoVisible).toBeFalse();
  });

  it('should set consent given to true', function () {
    component.onConsentGiven(true);
    expect(component.consentGiven).toBeTrue();
  });

  it('should set consent given to false', function () {
    component.onConsentGiven(false);
    expect(component.consentGiven).toBeFalse();
  });
})
