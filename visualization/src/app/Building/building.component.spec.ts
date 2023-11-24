import { TestBed } from '@angular/core/testing';
import { BuildingComponent } from './building.component';
import { BuildingService } from '../service/building-service.service';

describe('BuildingComponent', () => {
  let component: BuildingComponent;
  let buildingService: BuildingService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      providers: [ BuildingService ]
    })
      .compileComponents();

    buildingService = TestBed.inject(BuildingService);
    component = new BuildingComponent(buildingService);
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should call listBuildings on component creation', () => {
    spyOn(buildingService, 'listBuildings').and.callThrough();
    component = new BuildingComponent(buildingService);
    expect(buildingService.listBuildings).toHaveBeenCalled();
  });

  it('should set buildingList on listBuildings call', (done) => {
    const buildings = [{buildingCode: 'B1', maxLength: 100, maxWidth: 50}];
    spyOn(buildingService, 'listBuildings').and.returnValue(Promise.resolve(buildings));
    component.listBuildings();
    setTimeout(() => {
      expect(component.buildingList).toEqual(buildings);
      done();
    }, 0);
  });

  it('should throw error on listBuildings call', (done) => {
    spyOn(buildingService, 'listBuildings').and.returnValue(Promise.reject('error'));
    component.listBuildings();
    setTimeout(() => {
      expect(component.buildingList).toEqual([]);
      done();
    }, 0);
  });

});
