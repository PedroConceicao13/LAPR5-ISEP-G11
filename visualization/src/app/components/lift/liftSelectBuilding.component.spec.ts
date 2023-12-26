import { TestBed } from "@angular/core/testing";
import { BuildingService } from "../../service/building-service.service";
import { LiftSelectBuildingComponent } from "./lift-select-building.component";
import BuildingRoute from "../../routes/building-route";

describe("LiftSelectBuildingComponent", () => {
  let component: LiftSelectBuildingComponent;
  let buildingService: BuildingService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      providers: [BuildingService, BuildingRoute]
    }).compileComponents();

    buildingService = TestBed.inject(BuildingService);
    component = new LiftSelectBuildingComponent(buildingService);
  });

  it("should create", function() {
    expect(component).toBeTruthy();
  });

  it("should call listBuildings on component creation", function() {
    spyOn(buildingService, 'listBuildings').and.callThrough();
    component = new LiftSelectBuildingComponent(buildingService);
    expect(buildingService.listBuildings).toHaveBeenCalled();
  });

  it("should set buildingList on listBuildings call", function(done) {
    const buildings = [{
      buildingCode: 'B1',
      name: 'name',
      maxLength: 10,
      maxWidth: 10,
      description: 'description'
    }];

    spyOn(buildingService, 'listBuildings').and.returnValue(Promise.resolve(buildings));
    component.listBuildings();
    setTimeout(() => {
      expect(component.buildingList).toEqual(buildings);
      done();
    }, 0);
  });

  it('should handle error on listBuildings call', (done) => {
    const error = { message: 'Error occurred' };
    spyOn(buildingService, "listBuildings").and.returnValue(Promise.reject(error));
    spyOn(console, 'error');
    component.listBuildings();
    setTimeout(() => {
      expect(console.error).toHaveBeenCalledWith(error);
      done();
    }, 0);
  });
});
