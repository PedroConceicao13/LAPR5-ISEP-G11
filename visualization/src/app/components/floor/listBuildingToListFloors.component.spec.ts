import { TestBed } from '@angular/core/testing';
import { BuildingService } from '../../service/building-service.service';
import { ListBuildingToListFloorsComponent } from "./listBuildingToListFloors";
import FloorRoute from "../../routes/floor-route";
import BuildingRoute from "../../routes/building-route";

describe('ListBuildingToListFloorsComponent', () => {
  let component: ListBuildingToListFloorsComponent;
  let buildingService: BuildingService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      providers: [
        BuildingService,
        BuildingRoute,
        FloorRoute,
        FloorRoute
      ]
    })
      .compileComponents();

    buildingService = TestBed.inject(BuildingService);
    component = new ListBuildingToListFloorsComponent(buildingService);
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should call listBuildings on component creation', () => {
    spyOn(buildingService, 'listBuildings').and.callThrough();
    component = new ListBuildingToListFloorsComponent(buildingService);
    expect(buildingService.listBuildings).toHaveBeenCalled();
  });

  it('should set buildingList on listBuildings call for listBuildingToListFloors', (done) => {
    const buildings = [{
      buildingCode: "B1",
      name: "Building 1",
      maxLength: 10,
      maxWidth: 10,
      description: "Building 1"
    }];
    spyOn(buildingService, 'listBuildings').and.returnValue(Promise.resolve(buildings));
    component.listBuildings();
    setTimeout(() => {
      expect(component.buildingList).toEqual(buildings);
      done();
    }, 0);
  });

  it('should handle error on listRooms call for listBuildingToListFloors', (done) => {
    const error = { message: 'Error occurred' };
    spyOn(buildingService, 'listBuildings').and.returnValue(Promise.reject(error));
    spyOn(console, 'error');
    component.listBuildings();
    setTimeout(() => {
      expect(console.error).toHaveBeenCalledWith(error);
      done();
    }, 0);
  });



});
