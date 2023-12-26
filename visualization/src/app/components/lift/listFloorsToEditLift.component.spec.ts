import { ListFloorsToEditLiftComponent } from "./listFloorsToEditLift.component";
import { FloorService } from "../../service/floor-service.service";
import { ActivatedRoute } from "@angular/router";
import { TestBed } from "@angular/core/testing";
import {Floor} from "../../model/floor";
import FloorRoute from "../../routes/floor-route";

describe("ListFloorsToEditLiftComponent", function() {
  let component: ListFloorsToEditLiftComponent;
  let floorService: FloorService;
  let route: ActivatedRoute;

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
                get: (key: string) => {
                  switch (key) {
                    case 'buildingCode':
                      return 'B1';
                    case 'domain_id':
                      return 'D1';
                    default:
                      return null;
                  }
                }
              }
            }
          }
        }
      ]
    }).compileComponents();

    floorService = TestBed.inject(FloorService);
    route = TestBed.inject(ActivatedRoute);
    component = new ListFloorsToEditLiftComponent(floorService, route);
  });

  it("should create", function() {
    expect(component).toBeTruthy();
  });

  it("should call listFloors on component creation", function() {
    spyOn(floorService, 'listFloorsOfABuilding').and.callThrough();
    component = new ListFloorsToEditLiftComponent(floorService, route);
    expect(floorService.listFloorsOfABuilding).toHaveBeenCalled();
  });

  it("should set floorList on listFloors call", function(done) {
    const floors : Floor[] = [{
      domain_id: 1,
      buildingCode: "B1",
      floorNumber: 1,
      length: 10,
      width: 10,
      description: "Floor 1",
      passages: []
    }];

    spyOn(floorService, 'listFloorsOfABuilding').and.returnValue(Promise.resolve(floors));
    component.listFloors('B1');
    setTimeout(() => {
      expect(component.floorList).toEqual(floors);
      done();
    }, 0);
  });

  it('should handle error on listFloors call', (done) => {
    const error = { message: 'Error occurred' };
    spyOn(floorService, "listFloorsOfABuilding").and.returnValue(Promise.reject(error));
    spyOn(console, 'error');
    component.listFloors('B1');
    setTimeout(() => {
      expect(console.error).toHaveBeenCalledWith(error);
      done();
    }, 0);
  });

  it('should toggle selection', () => {
    const floor = {
      domain_id: 1,
      buildingCode: "B1",
      floorNumber: 1,
      length: 10,
      width: 10,
      description: "Floor 1",
      passages: []
    };
    component.toggleSelection(floor);
    expect(component.selectedFloors).toEqual([floor.domain_id.toString()]);
    component.toggleSelection(floor);
    expect(component.selectedFloors).toEqual([]);
  });

  it('should check if card is selected', () => {
    const floor = { domain_id: 'D1' };
    component.toggleSelection(floor);
    expect(component.isCardSelected(floor)).toBeTruthy();
    expect(component.isCardSelected({ domain_id: 'D2' })).toBeFalsy();
  });

  it('should check if submit is disabled', () => {
    const floor1 : Floor = {
      domain_id: 1,
      buildingCode: 'D1',
      floorNumber: 1,
      length: 10,
      width: 10,
      description: 'Floor 1',
      passages: []
    };

    const floor2 : Floor = {
      domain_id: 2,
      buildingCode: 'D2',
      floorNumber: 2,
      length: 10,
      width: 10,
      description: 'Floor 2',
      passages: []
    };

    expect(component.isSubmitDisabled()).toBeTruthy();
    component.selectedFloors.push(floor1.domain_id.toString());
    expect(component.isSubmitDisabled()).toBeTruthy();
    component.selectedFloors.push(floor2.domain_id.toString());
    expect(component.isSubmitDisabled()).toBeFalsy();
  });
});
