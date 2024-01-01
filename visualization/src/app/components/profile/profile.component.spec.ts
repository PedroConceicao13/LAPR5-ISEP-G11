import {ProfileComponent} from "./profile.component";
import {UserService} from "../../service/user-service.service";
import {Router} from "@angular/router";
import {DomSanitizer} from "@angular/platform-browser";
import {TestBed} from "@angular/core/testing";
import {RouterTestingModule} from "@angular/router/testing";

describe('ProfileComponent', () => {
  let component: ProfileComponent;
  let userService: UserService;
  let router: Router;
  let sanitizer: DomSanitizer;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RouterTestingModule, ProfileComponent],
      providers: [
        {
          provide: UserService,
          useValue: {
            profile: () => Promise.resolve({ email: 'test@test.com', firstName: 'Test', lastName: 'User' }),
            logout: () => {},
            deleteAccount: () => Promise.resolve(),
            edit: () => Promise.resolve()
          }
        },
        { provide: Router, useValue: { navigate: () => {} } },
        { provide: DomSanitizer, useValue: {} }
      ],
      declarations: []
    })
      .compileComponents();

    userService = TestBed.inject(UserService);
    router = TestBed.inject(Router);
    sanitizer = TestBed.inject(DomSanitizer);
    component = new ProfileComponent(userService, router, sanitizer);
  });


  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should call userService.profile on ngOnInit', (done) => {
    const profileSpy = spyOn(userService, 'profile').and.returnValue(Promise.resolve({}));
    component.ngOnInit();
    setTimeout(() => {
      expect(profileSpy).toHaveBeenCalled();
      done();
    }, 0);
  });

  it('should call userService.logout and router.navigate on logout', () => {
    const logoutSpy = spyOn(userService, 'logout').and.callThrough();
    const navigateSpy = spyOn(router, 'navigate').and.callThrough();
    component.logout();
    expect(logoutSpy).toHaveBeenCalled();
    expect(navigateSpy).toHaveBeenCalledWith(['/']);
  });

  it('should call userService.deleteAccount and logout on deleteAccount', (done) => {
    const deleteAccountSpy = spyOn(userService, 'deleteAccount').and.returnValue(Promise.resolve());
    const logoutSpy = spyOn(component, 'logout');
    component.deleteAccount();
    setTimeout(() => {
      expect(deleteAccountSpy).toHaveBeenCalled();
      expect(logoutSpy).toHaveBeenCalled();
      done();
    }, 0);
  });

  it('should call userService.edit on edit', (done) => {
    const editSpy = spyOn(userService, 'edit').and.returnValue(Promise.resolve());
    const toggleEditStateSpy = spyOn(component, 'toggleEditState');
    const ngOnInitSpy = spyOn(component, 'ngOnInit');
    const showSuccessMessageSpy = spyOn(component, 'showSuccessMessage');

    const firstNameInput = document.createElement('input');
    firstNameInput.id = 'firstName';
    firstNameInput.value = 'Test';
    document.body.appendChild(firstNameInput);

    component.edit();
    setTimeout(() => {
      expect(editSpy).toHaveBeenCalled();
      expect(toggleEditStateSpy).toHaveBeenCalled();
      expect(ngOnInitSpy).toHaveBeenCalled();
      expect(showSuccessMessageSpy).toHaveBeenCalled();
      done();
    }, 0);
  });

  it('should call showErrorMessage on edit error', (done) => {
    const error = "Error occurred";
    const editSpy = spyOn(userService, 'edit').and.returnValue(Promise.reject(error));
    const showErrorMessageSpy = spyOn(component, 'showErrorMessage');

    const firstNameInput = document.createElement('input');
    firstNameInput.id = 'firstName';
    firstNameInput.value = 'Test';
    document.body.appendChild(firstNameInput);

    component.edit();
    setTimeout(() => {
      expect(editSpy).toHaveBeenCalled();
      expect(showErrorMessageSpy).toHaveBeenCalledWith(error);
      done();
    }, 0);
  });


  it('should toggle editing state on toggleEditState', () => {
    component.editing = false;
    component.toggleEditState();
    expect(component.editing).toBeTrue();
    component.toggleEditState();
    expect(component.editing).toBeFalse();
  });

  it('should show error message on showErrorMessage', (done) => {
    const message = "Test error message";
    component.showErrorMessage(message);
    expect(component.showError).toBeTrue();
    expect(component.errorText).toEqual(message);
    setTimeout(() => {
      expect(component.showError).toBeFalse();
      done();
    }, 3000);
  });

  it('should show success message on showSuccessMessage', (done) => {
    component.showSuccessMessage();
    expect(component.showSuccess).toBeTrue();
    setTimeout(() => {
      expect(component.showSuccess).toBeFalse();
      done();
    }, 3000);
  });
});
