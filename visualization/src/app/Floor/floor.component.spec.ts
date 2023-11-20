import {TestBed } from '@angular/core/testing';
import { FloorComponent } from './floor.component';
import { FloorService } from '../service/floor-service.service';

describe('FloorComponent', () => {
  let component: FloorComponent;
  let floorService: FloorService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      providers: [ FloorService ]
    })
      .compileComponents();

    floorService = TestBed.inject(FloorService);
    component = new FloorComponent(floorService);
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should call listFloors on component creation', () => {
    spyOn(floorService, 'listFloors').and.callThrough();
    component = new FloorComponent(floorService);
    expect(floorService.listFloors).toHaveBeenCalled();
  });

  it('should set buildingList on listBuildings call', (done) => {
    const floors = [{
      floorNumber: "1",
      length: 10,
      width: 10,
      buildingCode: "B1"
    }];

    spyOn(floorService, 'listFloors').and.returnValue(Promise.resolve(floors));
    component.listFloors();
    setTimeout(() => {
      expect(component.floorList).toEqual(floors);
      done();
    }, 0);
  });


});
