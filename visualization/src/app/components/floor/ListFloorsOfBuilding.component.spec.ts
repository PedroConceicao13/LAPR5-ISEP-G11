import { TestBed } from "@angular/core/testing";
import { ListFloorsOfBuildingComponent } from "./ListFloorsOfBuilding.component";
import { FloorService } from "../../service/floor-service.service";
import { ActivatedRoute } from "@angular/router";
import { Floor } from "../../model/floor";
import FloorRoute from "../../routes/floor-route";

describe("ListFloorOfBuildingComponent", () => {
  let component: ListFloorsOfBuildingComponent;
  let floorService: FloorService;
  let route: ActivatedRoute;

  const mockBuildingCode = "B1";

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      providers: [
        FloorService,
        FloorRoute,
        {
          provide: ActivatedRoute,
          useValue: {
            snapshot: {
              paramMap: {
                get: () => mockBuildingCode // replace 'value' with the actual value you want to mock
              }
            }
          }
        }
      ]
    })
      .compileComponents();

    floorService = TestBed.inject(FloorService);
    route = TestBed.inject(ActivatedRoute);
    component = new ListFloorsOfBuildingComponent(floorService, route);
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });

  it("should call listFloors on component (FloorOfBuilding) creation", () => {
    spyOn(floorService, "listFloorsOfABuilding").and.callThrough();
    component = new ListFloorsOfBuildingComponent(floorService, route);
    expect(floorService.listFloorsOfABuilding).toHaveBeenCalled();
  });

  it("should set floorList on listFloors call (FloorOfBuilding)", (done) => {
    const floors = [{
      floorNumber: "1",
      length: 10,
      width: 10,
      buildingCode: mockBuildingCode
    } as unknown as Floor];

    spyOn(floorService, "listFloorsOfABuilding").and.returnValue(Promise.resolve(floors));
    component.listFloors(mockBuildingCode);
    setTimeout(() => {
      expect(component.floorList).toEqual(floors);
      done();
    }, 0);
  });

  it("should handle error on floorList call", (done) => {
    const error = { message: "Error occurred" };
    spyOn(floorService, "listFloorsOfABuilding").and.returnValue(Promise.reject(error));
    spyOn(console, "error");
    component.listFloors(mockBuildingCode);
    setTimeout(() => {
      expect(console.error).toHaveBeenCalledWith(error);
      done();
    }, 0);
  });


});
