import {ActivatedRoute, Router} from "@angular/router";
import {TestBed} from "@angular/core/testing";
import {SelectTwoRoomsRequisitionComponent} from "./selectTwoRoomsRequisition.component";
import {RoomService} from "../../service/room-service.service";
import {Room} from "../../model/room";
import RoomRoute from "../../routes/room-route";

describe("SelectTwoRoomsRequisitionComponent", () => {

  let component: SelectTwoRoomsRequisitionComponent;
  let roomService: RoomService;
  let route: ActivatedRoute;
  let router: Router;

  const room1 = {
    roomNumber: "1",
    floorId: "123123123-45sxasdD-12312356",
    roomCategory: "Office",
    length: 10,
    width: 20
  }

  const room2 = {
    roomNumber: "2",
    floorId: "123123123-45sxasdD-12312354",
    roomCategory: "Office",
    length: 10,
    width: 20
  }

  const roomList: Room[] = [room1, room2];

  describe("when taskType is 'Surveillance'", () => {
    beforeEach(async () => {
      await TestBed.configureTestingModule({
        providers: [
          RoomService,
          RoomRoute,
          Router,
          {
            provide: ActivatedRoute,
            useValue: {
              snapshot: {
                paramMap: {
                  get: (key: string) => key === 'domain_id' ? 'testDomainId' : 'Surveillance'
                }
              }
            }
          }
        ]
      })
        .compileComponents();

      roomService = TestBed.inject(RoomService);
      route = TestBed.inject(ActivatedRoute);
      router = TestBed.inject(Router);
      component = new SelectTwoRoomsRequisitionComponent(roomService, route, router);
    });

    it("should create", () => {
      expect(component).toBeTruthy();
    });

    it("should call listRooms on component creation", () => {
      spyOn(roomService, 'listRooms').and.returnValue(Promise.resolve(roomList));
      component = new SelectTwoRoomsRequisitionComponent(roomService, route, router);
      expect(roomService.listRooms).toHaveBeenCalled();
    });

    it("should call router.navigate on selectRooms", () => {
      spyOn(router, 'navigate');
      component.selectedRooms = [room1, room2];
      component.selectRooms();
      expect(router.navigate).toHaveBeenCalled();
    });

  });

  describe("when taskType is 'PickUpDelivery'", () => {
    beforeEach(async () => {
      await TestBed.configureTestingModule({
        providers: [
          RoomService,
          RoomRoute,
          Router,
          {
            provide: ActivatedRoute,
            useValue: {
              snapshot: {
                paramMap: {
                  get: (key: string) => key === 'domain_id' ? 'testDomainId' : 'PickUpDelivery'
                }
              }
            }
          }
        ]
      })
        .compileComponents();

      roomService = TestBed.inject(RoomService);
      route = TestBed.inject(ActivatedRoute);
      router = TestBed.inject(Router);
      component = new SelectTwoRoomsRequisitionComponent(roomService, route, router);
    });

    it("should create", () => {
      expect(component).toBeTruthy();
    });

    it("should call listRooms on component creation", () => {
      spyOn(roomService, 'listRooms').and.returnValue(Promise.resolve(roomList));
      component = new SelectTwoRoomsRequisitionComponent(roomService, route, router);
      expect(roomService.listRooms).toHaveBeenCalled();
    });

    it("should call router.navigate on selectRooms", () => {
      spyOn(router, 'navigate');
      component.selectedRooms = [room1, room2];
      component.selectRooms();
      expect(router.navigate).toHaveBeenCalled();
    });
  });
});
