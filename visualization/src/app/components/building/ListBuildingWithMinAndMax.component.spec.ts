import {TestBed} from '@angular/core/testing';
import {ListBuildingWithMinAndMaxComponent} from './ListBuildingWithMinAndMax.component';
import {BuildingService} from '../../service/building-service.service';
import {ActivatedRoute} from '@angular/router';
import {of} from 'rxjs';
import BuildingRoute from "../../routes/building-route";

describe('ListBuildingWithMinAndMaxComponent', () => {
  let component: ListBuildingWithMinAndMaxComponent;
  let buildingService: BuildingService;
  let route: ActivatedRoute;

  const mockMin = 1;
  const mockMax = 5;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      providers: [
        BuildingService,
        BuildingRoute,
        {
          provide: ActivatedRoute,
          useValue: {
            params: of({min: mockMin, max: mockMax})
          }
        }
      ]
    })
      .compileComponents();

    buildingService = TestBed.inject(BuildingService);
    route = TestBed.inject(ActivatedRoute);
    component = new ListBuildingWithMinAndMaxComponent(buildingService, route);
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should call listBuildingsWithMaxAndMinFloors on component creation', () => {
    spyOn(buildingService, "listBuildingsWithMaxAndMinFloors").and.callThrough();
    component = new ListBuildingWithMinAndMaxComponent(buildingService, route);
    expect(buildingService.listBuildingsWithMaxAndMinFloors).toHaveBeenCalled();
  });

  it('should set buildingList on listBuildingsWithMaxAndMinFloors call', (done) => {
    const buildings = [{
      buildingCode: "B1",
      name: "Building 1",
      maxLength: 10,
      maxWidth: 10,
      description: "Building 1"
    }];

    spyOn(buildingService, "listBuildingsWithMaxAndMinFloors").and.returnValue(Promise.resolve(buildings));
    component.listBuildingsWithMaxAndMinFloors();
    setTimeout(() => {
      expect(component.buildingList).toEqual(buildings);
      done();
    }, 0);
  });

  it('should handle error on buildingList call', (done) => {
    const error = {message: 'Error occurred'};
    spyOn(buildingService, "listBuildingsWithMaxAndMinFloors").and.returnValue(Promise.reject(error));
    spyOn(console, 'error');
    component.listBuildingsWithMaxAndMinFloors();
    setTimeout(() => {
      expect(console.error).toHaveBeenCalledWith(error);
      done();
    }, 0);
  });
});
