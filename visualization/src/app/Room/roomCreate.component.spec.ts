/*import { TestBed } from '@angular/core/testing';

import { RoomService } from '../service/room-service.service';
import { ActivatedRoute } from '@angular/router';
import { of } from 'rxjs';
import {RoomCreateComponent} from "./roomCreate.component";

describe('RoomCreateComponent', () => {
  let component: RoomCreateComponent;
  let roomService: RoomService;
  let route: ActivatedRoute;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      providers: [
        RoomService,
        { provide: ActivatedRoute, useValue: { snapshot: { paramMap: { get: () => 'domain_id' } } } }
      ]
    })
      .compileComponents();

    roomService = TestBed.inject(RoomService);
    route = TestBed.inject(ActivatedRoute);
    component = new RoomCreateComponent(roomService, route);
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should call createRoom on component creation', () => {
    spyOn(roomService, 'createRoom').and.callThrough();
    component = new RoomCreateComponent(roomService, route);
    expect(roomService.createRoom).toHaveBeenCalled();
  });

  it('should set showSuccess on createRoom call', (done) => {
    spyOn(roomService, 'createRoom').and.returnValue(Promise.resolve());
    component.createRoom();
    setTimeout(() => {
      expect(component.showSuccess).toEqual(true);
      done();
    }, 0);
  });

  it('should set showError on createRoom error', (done) => {
    spyOn(roomService, 'createRoom').and.returnValue(Promise.reject({message: 'Error'}));
    component.createRoom();
    setTimeout(() => {
      expect(component.showError).toEqual(true);
      done();
    }, 0);
  });
});*/
