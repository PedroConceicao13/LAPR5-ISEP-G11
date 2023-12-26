import {TestBed} from "@angular/core/testing";
import {FloorListBuildingsComponent} from "./floorListBuildings.component";
import {BuildingService} from "../../service/building-service.service";
import {Building} from "../../model/building";
import BuildingRoute from "../../routes/building-route";

describe("FloorListBuildingsComponent", () => {
  let component: FloorListBuildingsComponent;
  let buildingService: BuildingService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      providers: [
        BuildingService,
        BuildingRoute,
      ]
    })
      .compileComponents();

    buildingService = TestBed.inject(BuildingService);
    component = new FloorListBuildingsComponent(buildingService);
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });

  it("should call listBuildings on component creation", () => {
    spyOn(buildingService, "listBuildings").and.callThrough();
    component = new FloorListBuildingsComponent(buildingService);
    expect(buildingService.listBuildings).toHaveBeenCalled();
  });

  it("should set buildingList on listBuildings call for FloorListBuildings", (done) => {
    const buildings = [{buildingCode: "B1", maxLength: 100, maxWidth: 50} as unknown as Building];
    spyOn(buildingService, "listBuildings").and.returnValue(Promise.resolve(buildings));
    component.listBuildings();
    setTimeout(() => {
      expect(component.buildingList).toEqual(buildings);
      done();
    }, 0);
  });

  it("should handle error on listRooms call", (done) => {
    const error = {message: "Error occurred"};
    spyOn(buildingService, "listBuildings").and.returnValue(Promise.reject(error));
    spyOn(console, "error");
    component.listBuildings();
    setTimeout(() => {
      expect(console.error).toHaveBeenCalledWith(error);
      done();
    }, 0);
  });

});
