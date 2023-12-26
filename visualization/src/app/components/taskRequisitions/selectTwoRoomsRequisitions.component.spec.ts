import {SelectTwoRoomsRequisitionComponent} from "./selectTwoRoomsRequisition.component";
import {RoomService} from "../../service/room-service.service";
import {ActivatedRoute, Router} from "@angular/router";
import {fakeAsync, TestBed, tick} from "@angular/core/testing";


describe('SelectTwoRequisitionsComponent', () => {

  let component: SelectTwoRoomsRequisitionComponent;
  let roomService: RoomService;
  let router: Router;
  let route: ActivatedRoute;

  beforeEach(() => {
    // @ts-ignore
    TestBed.configureTestingModule({
      providers: [
        RoomService,
        {
          provide: Router,
          useValue: {
            navigate: jasmine.createSpy('navigate'),
            navigateByUrl: jasmine.createSpy('navigateByUrl').and.returnValue(Promise.resolve(true)),
            url: '/current-url'
          }
        },
        {
          provide: ActivatedRoute,
          useValue: {
            snapshot: {
              paramMap: {
                get: (key: string) => {
                  if (key === 'domain_id') {
                    return '1';
                  } else if (key === 'taskType') {
                    return 'Surveillance';
                  }
                }
              }
            }
          }
        }
      ]
    }).compileComponents();

    roomService = TestBed.inject(RoomService);
    router = TestBed.inject(Router);
    component = new SelectTwoRoomsRequisitionComponent(roomService, router);

  });


});


