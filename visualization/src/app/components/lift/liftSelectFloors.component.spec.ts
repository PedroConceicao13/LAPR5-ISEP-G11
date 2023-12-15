import { LiftSelectFloorsComponent } from "./liftSelectFloors.component";
import { FloorService } from "../../service/floor-service.service";
import { TestBed } from "@angular/core/testing";
import { ActivatedRoute } from "@angular/router";

describe('LiftSelectFloorsComponent', () => {
  let component: LiftSelectFloorsComponent;
  let floorService: FloorService;
  let route: ActivatedRoute;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      providers: [FloorService,
        {
          provide: ActivatedRoute,
          useValue: {
            snapshot: {
              paramMap: {
                get: () => 'B1'
              }
            }
          }
        }
      ]
    }).compileComponents();

    floorService = TestBed.inject(FloorService);
    route = TestBed.inject(ActivatedRoute);
    component = new LiftSelectFloorsComponent(floorService, route);
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should call listFloors on component creation', () => {
    spyOn(floorService, 'listFloorsOfABuilding').and.callThrough();
    component = new LiftSelectFloorsComponent(floorService, route);
    expect(floorService.listFloorsOfABuilding).toHaveBeenCalled();
  });

  it('should set floorList on listFloors call', (done) => {
    const floors = [{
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
      passages: [] };
    component.toggleSelection(floor);
    expect(component.selectedFloors).toEqual([floor]);
    component.toggleSelection(floor);
    expect(component.selectedFloors).toEqual([]);
  });

  it('should return true if card is selected', () => {
    const floor = { domain_id: 1 };
    component.toggleSelection(floor);
    expect(component.isCardSelected(floor)).toBeTrue();
  });

  it('should return false if card is not selected', () => {
    const floor = { domain_id: 1 };
    expect(component.isCardSelected(floor)).toBeFalse();
  });

  it('should return true if submit is disabled', () => {
    expect(component.isSubmitDisabled()).toBeTrue();
  });

  it('should return false if submit is not disabled', () => {
    const floor1 = {
      domain_id: 1,
      buildingCode: "B1",
      floorNumber: 1,
      length: 10,
      width: 10,
      description: "Floor 1",
      passages: [] };
    const floor2 = {
      domain_id: 2,
      buildingCode: "B2",
      floorNumber: 1,
      length: 10,
      width: 10,
      description: "Floor 1",
      passages: []
    };
    component.toggleSelection(floor1);
    component.toggleSelection(floor2);
    expect(component.isSubmitDisabled()).toBeFalse();
  });
})
