import {ProfileComponent} from "./profile.component";
import {TestBed} from "@angular/core/testing";
import {UserService} from "../../service/user-service.service";
import {Router} from "@angular/router";

describe("ProfileComponent", () => {
  let userService: UserService;
  let router: Router;
  let component: ProfileComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      providers: [
        UserService,
        {
          provide: Router,
          useValue: {
            navigate: jasmine.createSpy('navigate')
          }
        }
      ]
    }).compileComponents();

    userService = TestBed.inject(UserService);
    router = TestBed.inject(Router);
    component = new ProfileComponent(userService, router);
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  })
})
