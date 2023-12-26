import { FloorService } from "./floor-service.service";
import {TestBed} from "@angular/core/testing";
import FloorRoute from "../routes/floor-route";

describe("FloorService", () => {
  let service: FloorService;
  let floorRouteSpy: jasmine.SpyObj<FloorRoute>;

  beforeEach(() => {
    const spy = jasmine.createSpyObj("FloorRoute", ["createFloor", "listFloors", "editFloor", "listFloorsOfABuilding"]);

    TestBed.configureTestingModule({
      providers: [FloorService, { provide: FloorRoute, useValue: spy }]
    })

    floorRouteSpy = TestBed.inject(FloorRoute) as jasmine.SpyObj<FloorRoute>;
    service = TestBed.inject(FloorService);
  });

  it("should create", () => {
    expect(service).toBeTruthy();
  });

  it("should call createFloor on FloorRoute when createFloor is called", () => {
    const expectedData = '{"floorNumber":1,"length":2,"width":3,"buildingCode":"code","description":"plan"}';
    service.createFloor(1, 2, 3, "code", "plan");
    expect(floorRouteSpy.createFloor).toHaveBeenCalledWith(expectedData);
  });

  it("should call listFloors on FloorRoute when listFloors is called", () => {
    service.listFloors();
    expect(floorRouteSpy.listFloors).toHaveBeenCalled();
  });

  it("should call editFloor on FloorRoute when editFloor is called", () => {
    const expectedData = '{"floorNumber":1,"length":2,"width":3,"description":"plan"}';
    service.editFloor("id", 1, 2, 3, "plan");
    expect(floorRouteSpy.editFloor).toHaveBeenCalledWith("id", expectedData);
  });

  it("should call listFloorsOfABuilding on FloorRoute when listFloorsOfABuilding is called", () => {
    service.listFloorsOfABuilding("code");
    expect(floorRouteSpy.listFloorsOfABuilding).toHaveBeenCalledWith("code");
  });
});
