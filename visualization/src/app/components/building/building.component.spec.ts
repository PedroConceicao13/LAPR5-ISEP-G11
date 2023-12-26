import {TestBed} from "@angular/core/testing";
import {BuildingComponent} from "./building.component";
import {BuildingService} from "../../service/building-service.service";
import {Building} from "../../model/building";
import BuildingRoute from "../../routes/building-route";

describe("BuildingComponent", () => {
  let component: BuildingComponent;
  let buildingService: BuildingService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      providers: [
        BuildingService,
        BuildingRoute
      ]
    }).compileComponents();

    buildingService = TestBed.inject(BuildingService);
    component = new BuildingComponent(buildingService);
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });

  it("should call listBuildings on component creation", () => {
    spyOn(buildingService, "listBuildings").and.callThrough();
    component = new BuildingComponent(buildingService);
    expect(buildingService.listBuildings).toHaveBeenCalled();
  });

  it("should set buildingList on listBuildings call", (done) => {
    const buildings = [{buildingCode: "B1", maxLength: 100, maxWidth: 50} as unknown as Building];
    spyOn(buildingService, "listBuildings").and.returnValue(Promise.resolve(buildings));
    component.listBuildings();
    setTimeout(() => {
      expect(component.buildingList).toEqual(buildings);
      done();
    }, 0);
  });

  it("should handle errors on listBuildings call", (done) => {
    const error = new Error("An error occurred");
    spyOn(buildingService, "listBuildings").and.returnValue(Promise.reject(error));
    spyOn(console, "error");
    component.listBuildings();
    setTimeout(() => {
      expect(console.error).toHaveBeenCalledWith(error);
      done();
    }, 0);
  });


});
