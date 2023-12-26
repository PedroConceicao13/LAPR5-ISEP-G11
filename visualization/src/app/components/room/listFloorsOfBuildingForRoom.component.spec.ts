import {TestBed} from '@angular/core/testing';

import {FloorService} from '../../service/floor-service.service';
import {ActivatedRoute} from '@angular/router';
import {ListFloorsOfBuildingForRoomComponent} from "./ListFloorsOfBuildingForRoom.component";
import FloorRoute from "../../routes/floor-route";

describe('ListFloorsOfBuildingForRoomComponent', () => {
  let component: ListFloorsOfBuildingForRoomComponent;
  let floorService: FloorService;
  let route: ActivatedRoute;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      providers: [
        FloorService,
        FloorRoute,
        {provide: ActivatedRoute, useValue: {snapshot: {paramMap: {get: () => 'buildingCode'}}}}
      ]
    })
      .compileComponents();

    floorService = TestBed.inject(FloorService);
    route = TestBed.inject(ActivatedRoute);
    component = new ListFloorsOfBuildingForRoomComponent(floorService, route);
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should call listFloors on component creation', () => {
    spyOn(floorService, 'listFloorsOfABuilding').and.callThrough();
    component = new ListFloorsOfBuildingForRoomComponent(floorService, route);
    expect(floorService.listFloorsOfABuilding).toHaveBeenCalled();
  });

  it('should set floorList on listFloors call', (done) => {
    const floors = [{
      domain_id: 1,
      buildingCode: "B1",
      floorNumber: 1,
      length: 10,
      width: 10,
      description: "Floor 1",
      passages: []
    }];
    spyOn(floorService, 'listFloorsOfABuilding').and.returnValue(Promise.resolve(floors));
    component.listFloors('B1');
    setTimeout(() => {
      expect(component.floorList).toEqual(floors);
      done();
    }, 0);
  });

  it('should handle error on listFloors call', (done) => {
    spyOn(console, 'log');
    const error = {message: 'Error occurred'};
    spyOn(floorService, 'listFloorsOfABuilding').and.returnValue(Promise.reject(error));
    component.listFloors('B1');
    setTimeout(() => {
      expect(console.log).toHaveBeenCalledWith(error);
      done();
    }, 0);
  });
});
