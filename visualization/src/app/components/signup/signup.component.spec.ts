/*describe("signupComponent", () => {
  let component: SignupComponent;
  let userService: UserService;
  let router: Router;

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
    component = new SignupComponent(userService, router);
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  })
})*/
