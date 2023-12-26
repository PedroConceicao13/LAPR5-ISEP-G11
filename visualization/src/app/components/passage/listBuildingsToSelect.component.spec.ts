import { TestBed } from '@angular/core/testing';

import { BuildingService } from '../../service/building-service.service';
import {ListBuildingsToSelectComponent} from "./listBuildingsToSelect.component";
import {Building} from "../../model/building";
import BuildingRoute from "../../routes/building-route";

describe('ListBuildingsToSelectComponent', () => {
  let component: ListBuildingsToSelectComponent;
  let buildingService: BuildingService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      providers: [
        BuildingService,
        BuildingRoute
      ]
    })
      .compileComponents();

    buildingService = TestBed.inject(BuildingService);
    component = new ListBuildingsToSelectComponent(buildingService);
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should call listBuildings on component creation', () => {
    spyOn(buildingService, 'listBuildings').and.callThrough();
    component = new ListBuildingsToSelectComponent(buildingService);
    expect(buildingService.listBuildings).toHaveBeenCalled();
  });

  it('should set buildingList on listBuildings call', (done) => {
    const buildings : Building[] = [{
      buildingCode: 'B1',
      name: 'Building 1',
      maxLength: 10,
      maxWidth: 10,
      description: 'Description'
    }];
    spyOn(buildingService, 'listBuildings').and.returnValue(Promise.resolve(buildings));
    component.listBuildings();
    setTimeout(() => {
      expect(component.buildingList).toEqual(buildings);
      done();
    }, 0);
  });

  it('should handle error on listBuildings call', (done) => {
    spyOn(console, 'error');
    const error = { message: 'Error occurred' };
    spyOn(buildingService, 'listBuildings').and.returnValue(Promise.reject(error));
    component.listBuildings();
    setTimeout(() => {
      expect(console.error).toHaveBeenCalledWith(error);
      done();
    }, 0);
  });
});
