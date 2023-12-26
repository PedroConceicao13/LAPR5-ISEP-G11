import {RegistrationComponent} from "./registration.component";
import {UserService} from "../../service/user-service.service";
import {Router} from "@angular/router";
import {TestBed} from "@angular/core/testing";
import {AuthService} from "@auth0/auth0-angular";
import UserRoute from "../../routes/user-route";

describe("registrationComponent", () => {
  let component: RegistrationComponent;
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
    component = new RegistrationComponent(userService, router);
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  })

  it("should get roles", () => {
    spyOn(userService, 'getRoles').and.returnValue(Promise.resolve([['admin', 'Admin']]));
    component.getRoles();
    expect(userService.getRoles).toHaveBeenCalled();
  });

  it("should submit", () => {
    const mockInputElements = {
      0: {value: 'firstName'} as HTMLInputElement,
      1: {value: 'lastName'} as HTMLInputElement,
      2: {value: 'email'} as HTMLInputElement,
      3: {value: 'phone'} as HTMLInputElement,
      4: {value: 'password'} as HTMLInputElement,
      5: {value: 'password'} as HTMLInputElement,
      length: 6
    };

    const mockSelectElement = {
      0: {value: 'role'} as HTMLSelectElement,
      length: 1
    };

    const getElementsByTagNameSpy = spyOn(document, 'getElementsByTagName');
    getElementsByTagNameSpy.withArgs('input').and.returnValue(mockInputElements as any);
    getElementsByTagNameSpy.withArgs('select').and.returnValue(mockSelectElement as any);
    spyOn(userService, 'registerUser').and.returnValue(Promise.resolve());

    component.submit();
    expect(userService.registerUser).toHaveBeenCalled();
  });

  it("should not submit if passwords do not match", () => {
    const mockInputElements = {
      0: {value: 'firstName'} as HTMLInputElement,
      1: {value: 'lastName'} as HTMLInputElement,
      2: {value: 'email'} as HTMLInputElement,
      3: {value: 'phone'} as HTMLInputElement,
      4: {value: 'password'} as HTMLInputElement,
      5: {value: 'different'} as HTMLInputElement,
      length: 6
    };

    const mockSelectElement = {
      0: {value: 'role'} as HTMLSelectElement,
      length: 1
    };

    const getElementsByTagNameSpy = spyOn(document, 'getElementsByTagName');
    getElementsByTagNameSpy.withArgs('input').and.returnValue(mockInputElements as any);
    getElementsByTagNameSpy.withArgs('select').and.returnValue(mockSelectElement as any);
    spyOn(userService, 'registerUser').and.returnValue(Promise.resolve());

    component.submit();
    expect(userService.registerUser).not.toHaveBeenCalled();
  });

  it("should show error message", () => {
    component.showErrorMessage('error');
    expect(component.errorText).toEqual('error');
  });
})
