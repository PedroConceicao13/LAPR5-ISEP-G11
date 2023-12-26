import {TestBed} from "@angular/core/testing";
import {RoomComponent} from "./room.component";
import {RoomService} from "../../service/room-service.service";
import {Room} from "../../model/room";
import RoomRoute from "../../routes/room-route";

describe("RoomComponent", () => {
  let component: RoomComponent;
  let roomService: RoomService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      providers: [RoomService, RoomRoute]
    }).compileComponents();

    roomService = TestBed.inject(RoomService);
    component = new RoomComponent(roomService);
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });

  it("should call listRooms on component creation", () => {
    spyOn(roomService, "listRooms").and.callThrough();
    component = new RoomComponent(roomService);
    expect(roomService.listRooms).toHaveBeenCalled();
  });

  it("should set roomList on listRooms call", (done) => {
    const rooms = [{roomNumber: "R1", floorId: 1, length: 100, width: 50} as unknown as Room];
    spyOn(roomService, "listRooms").and.returnValue(Promise.resolve(rooms));
    component.listRooms();
    setTimeout(() => {
      expect(component.roomList).toEqual(rooms);
      done();
    }, 0);
  });

  it("should handle error on listRooms call", (done) => {
    const error = {message: "Error occurred"};
    spyOn(roomService, "listRooms").and.returnValue(Promise.reject(error));
    spyOn(console, "error");
    component.listRooms();
    setTimeout(() => {
      expect(console.error).toHaveBeenCalledWith(error);
      done();
    }, 0);
  });

});
