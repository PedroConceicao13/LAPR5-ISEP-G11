/*describe("registrationComponent", () => {
  let component: RegistrationComponent;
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

    component = new RegistrationComponent(userService, router);
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  })
})*/
