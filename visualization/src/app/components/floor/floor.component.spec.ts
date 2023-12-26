import {TestBed } from '@angular/core/testing';
import { FloorComponent } from './floor.component';
import { FloorService } from '../../service/floor-service.service';
import {Floor} from "../../model/floor";
import FloorRoute from "../../routes/floor-route";

describe('FloorComponent', () => {
  let component: FloorComponent;
  let floorService: FloorService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      providers: [
        FloorService,
        FloorRoute
      ]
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

  it('should set floorList on listFloors call', (done) => {
    const floors: Floor[] = [{
      domain_id: 1,
      buildingCode: "B1",
      floorNumber: 1,
      length: 10,
      width: 10,
      description: "Floor 1",
      passages: []
    }];

    spyOn(floorService, 'listFloors').and.returnValue(Promise.resolve(floors));
    component.listFloors();
    setTimeout(() => {
      expect(component.floorList).toEqual(floors);
      done();
    }, 0);
  });

  it('should handle error on floorList call', (done) => {
    const error = { message: 'Error occurred' };
    spyOn(floorService, "listFloors").and.returnValue(Promise.reject(error));
    spyOn(console, 'error');
    component.listFloors();
    setTimeout(() => {
      expect(console.error).toHaveBeenCalledWith(error);
      done();
    }, 0);
  });


});
