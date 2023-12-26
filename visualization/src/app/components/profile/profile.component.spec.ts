// describe("ProfileComponent", () => {
//   let userService: UserService;
//   let router: Router;
//   let component: ProfileComponent;
//
//   beforeEach(async () => {
//     await TestBed.configureTestingModule({
//       providers: [
//         UserService,
//         {
//           provide: Router,
//           useValue: {
//             navigate: jasmine.createSpy('navigate')
//           }
//         }
//       ]
//     }).compileComponents();
//
//     userService = TestBed.inject(UserService);
//     router = TestBed.inject(Router);
//     component = new ProfileComponent(userService, router);
//   });
//
//   it("should create", () => {
//     expect(component).toBeTruthy();
//   })
// })
