import {ComponentFixture, fakeAsync, TestBed, tick} from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';

import { RoomService } from '../../service/room-service.service';
import {ActivatedRoute, Router} from '@angular/router';
import {SelectTwoRoomsRequisitionComponent} from "./selectTwoRoomsRequisition.component";
import {Room} from "../../model/room";
import RoomRoute from "../../routes/room-route";

describe('SelectTwoRoomsRequisitionComponent', () => {
  let component: SelectTwoRoomsRequisitionComponent;
  let route: ActivatedRoute;
  let router: Router;
  let roomService: RoomService;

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

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RouterTestingModule, SelectTwoRoomsRequisitionComponent],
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
      ],
      declarations: []
    })
      .compileComponents();

    route = TestBed.inject(ActivatedRoute);
    router = TestBed.inject(Router);
    roomService = TestBed.inject(RoomService);
    component = new SelectTwoRoomsRequisitionComponent(roomService, route, router);
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should list rooms', (done) => {
    spyOn(roomService, 'listRooms').and.returnValue(Promise.resolve(roomList));
    component.listRooms();
    setTimeout(() => {
      expect(component.roomList).toEqual(roomList);
      done();
    }, 0);
  });

  it('should handle error on listRooms call', (done) => {
    const error = { message: 'Error occurred' };
    spyOn(roomService, 'listRooms').and.returnValue(Promise.reject(error));
    spyOn(console, 'error');
    component.listRooms();
    setTimeout(() => {
      expect(console.error).toHaveBeenCalledWith(error);
      done();
    }, 0);
  });

  it('should select rooms and navigate to correct route for Surveillance task', () => {
    const spy = spyOn(router, 'navigate');
    component.taskType = 'Surveillance';
    component.selectedRooms = [room1, room2];
    component.selectRooms();
    expect(spy).toHaveBeenCalledWith(['/createTaskRequisitions/' + room1.roomNumber + '/' + room2.roomNumber + '/testDomainId/Surveillance']);
  });


  it('should select rooms and navigate to correct route for PickUpDelivery task', () => {
    const spy = spyOn(router, 'navigate');
    component.taskType = 'PickUpDelivery';
    component.selectedRooms = [room1, room2];
    component.selectRooms();
    expect(spy).toHaveBeenCalledWith(['/createTaskRequisitions/' + room1.roomNumber + '/' + room2.roomNumber + '/PickUpDelivery']);
  });


  it('should not select rooms if less than 2 rooms are selected', () => {
    const spy = spyOn(router, 'navigate');
    component.selectedRooms = [room1];
    component.selectRooms();
    expect(spy).not.toHaveBeenCalled();
  });

  it('should disable choose button if less than 2 rooms are selected', () => {
    component.selectedRooms = [room1];
    expect(component.isChooseDisabled()).toBeTrue();
  });

  it('should enable choose button if 2 rooms are selected', () => {
    component.selectedRooms = [room1, room2];
    expect(component.isChooseDisabled()).toBeFalse();
  });

  it('should toggle room selection', () => {
    component.toggleSelection(room1);
    expect(component.selectedRooms).toEqual([room1]);
    component.toggleSelection(room1);
    expect(component.selectedRooms).toEqual([]);
  });

  it('should show error message and hide it after 3 seconds', fakeAsync(() => {
    const message = 'Error occurred';
    component.showErrorMessage(message);
    expect(component.errorText).toEqual(message);
    expect(component.showError).toBeTrue();
    tick(3000);
    expect(component.showError).toBeFalse();
  }));
});
