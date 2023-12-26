import { BuildingService } from "./building-service.service";
import {TestBed} from "@angular/core/testing";
import BuildingRoute from "../routes/building-route";

describe('BuildingService', () => {
  let service: BuildingService;
  let buildingRouteSpy: jasmine.SpyObj<BuildingRoute>;

  beforeEach(() => {
    const spy = jasmine.createSpyObj('BuildingRoute', ['createBuilding', 'listBuildings', 'editBuilding', 'listBuildingsWithMaxAndMinFloors']);

    TestBed.configureTestingModule({
      providers: [BuildingService, { provide: BuildingRoute, useValue: spy }]
    });

    buildingRouteSpy = TestBed.inject(BuildingRoute) as jasmine.SpyObj<BuildingRoute>;
    service = TestBed.inject(BuildingService);
  });

  it('should create', () => {
    expect(service).toBeTruthy();
  });

  it('should call createBuilding on BuildingRoute when createBuilding is called', () => {
    const expectedData = '{"buildingCode":"code","name":"name","maxLength":2,"maxWidth":3,"description":"description"}';
    service.createBuilding('code', 'name', 2, 3, 'description');
    expect(buildingRouteSpy.createBuilding).toHaveBeenCalledWith(expectedData);
  });

  it('should call listBuildings on BuildingRoute when listBuildings is called', () => {
    service.listBuildings();
    expect(buildingRouteSpy.listBuildings).toHaveBeenCalled();
  });

  it('should call editBuilding on BuildingRoute when editBuilding is called', () => {
    const expectedData = '{"name":"name","maxLength":2,"maxWidth":3,"description":"description"}';
    service.editBuilding('code', 'name', 2, 3, 'description');
    expect(buildingRouteSpy.editBuilding).toHaveBeenCalledWith('code', expectedData);
  });

  it('should call listBuildingsWithMaxAndMinFloors on BuildingRoute when listBuildingsWithMaxAndMinFloors is called', () => {
    service.listBuildingsWithMaxAndMinFloors(1, 2);
    expect(buildingRouteSpy.listBuildingsWithMaxAndMinFloors).toHaveBeenCalledWith(1, 2);
  });
});
