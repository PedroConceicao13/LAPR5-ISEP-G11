import { LiftComponent } from "./lift.component";
import { LiftService } from "../../service/lift-service.service";
import { TestBed } from "@angular/core/testing";
import {Lift} from "../../model/lift";
import LiftRoute from "../../routes/lift-route";

describe('LiftComponent', () => {
  let component: LiftComponent;
  let liftService: LiftService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      providers: [
        LiftService,
        LiftRoute
      ]
    }).compileComponents();

    liftService = TestBed.inject(LiftService);
    component = new LiftComponent(liftService);
  });

  it("should create", function() {
    expect(component).toBeTruthy();
  });

  it("should call listLifts on component creation", function() {
    spyOn(liftService, 'listLifts').and.callThrough();
    component = new LiftComponent(liftService);
    expect(liftService.listLifts).toHaveBeenCalled();
  });

  it("should set liftList on listLifts call", function(done) {
    const lifts: Lift[] = [{
      domain_id: '1',
      buildingCode: 'B1',
      liftCode: 'asd',
      floorIds: ['id1', 'id2'],
      brand: 'brand',
      model: 'model',
      serialNumber: 'serialNumber',
      description: 'description'
    }];

    spyOn(liftService, 'listLifts').and.returnValue(Promise.resolve(lifts));
    component.listLifts();
    setTimeout(() => {
      expect(component.liftList).toEqual(lifts);
      done();
    }, 0);
  });

  it('should handle error on listLift call', (done) => {
    const error = { message: 'Error occurred' };
    spyOn(liftService, "listLifts").and.returnValue(Promise.reject(error));
    spyOn(console, 'error');
    component.listLifts();
    setTimeout(() => {
      expect(console.error).toHaveBeenCalledWith(error);
      done();
    }, 0);
  });
})
