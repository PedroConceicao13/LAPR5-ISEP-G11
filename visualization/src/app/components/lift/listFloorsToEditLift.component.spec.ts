import { ListFloorsToEditLiftComponent } from "./listFloorsToEditLift.component";
import { FloorService } from "../../service/floor-service.service";
import { ActivatedRoute } from "@angular/router";
import { TestBed } from "@angular/core/testing";

describe("ListFloorsToEditLiftComponent", function() {
  let component: ListFloorsToEditLiftComponent;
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
    const floors = [{
      domain_id: 'D1',
      name: 'name',
      length: 10,
      width: 10,
      description: 'description'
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
    const floor = { domain_id: 'D1' };
    component.toggleSelection(floor);
    expect(component.selectedFloors).toEqual(['D1']);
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
    expect(component.isSubmitDisabled()).toBeTruthy();
    component.selectedFloors.push('D1');
    expect(component.isSubmitDisabled()).toBeTruthy();
    component.selectedFloors.push('D2');
    expect(component.isSubmitDisabled()).toBeFalsy();
  });
});
