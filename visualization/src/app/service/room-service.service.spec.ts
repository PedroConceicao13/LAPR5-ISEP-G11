import { RoomService } from "./room-service.service";
import RoomRoute from "../routes/room-route";
import {TestBed} from "@angular/core/testing";

describe('RoomService', () => {
    let service: RoomService;
    let roomRouteSpy: jasmine.SpyObj<RoomRoute>;

    beforeEach(() => {
      const spy = jasmine.createSpyObj('RoomRoute', ['createRoom', 'listRooms']);

      TestBed.configureTestingModule({
        providers: [RoomService, { provide: RoomRoute, useValue: spy }]
      });

      roomRouteSpy = TestBed.inject(RoomRoute) as jasmine.SpyObj<RoomRoute>;
      service = TestBed.inject(RoomService);
    });

    it('should create', () => {
        expect(service).toBeTruthy();
    });

    it('should call createRoom on RoomRoute when createRoom is called', () => {
        const expectedData = '{"roomNumber":"roomNumber","floorId":"floorId","roomCategory":"roomCategory","length":1,"width":1,"description":"description"}';
        service.createRoom('roomNumber', 'floorId', 'roomCategory', 1, 1, 'description');
        expect(roomRouteSpy.createRoom).toHaveBeenCalledWith(expectedData);
    });

    it('should call listRooms on RoomRoute when listRooms is called', () => {
        service.listRooms();
        expect(roomRouteSpy.listRooms).toHaveBeenCalled();
    });
});
