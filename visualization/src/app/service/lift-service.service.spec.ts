import { LiftService } from "./lift-service.service";
import LiftRoute from "../routes/lift-route";
import {TestBed} from "@angular/core/testing";

describe("LiftService", () => {
  let service: LiftService;
  let liftRouteSpy: jasmine.SpyObj<LiftRoute>;

  beforeEach(() => {
    const spy = jasmine.createSpyObj("LiftRoute", ["createLift", "listLifts", "editLift"]);

    TestBed.configureTestingModule({
      providers: [LiftService, { provide: LiftRoute, useValue: spy }]
    })

    liftRouteSpy = TestBed.inject(LiftRoute) as jasmine.SpyObj<LiftRoute>;
    service = TestBed.inject(LiftService);
  });

  it("should create", () => {
    expect(service).toBeTruthy();
  });

  it("should call createLift on LiftRoute when createLift is called", () => {
    const expectedData = '{"buildingCode":"code","floorIds":["id1","id2"],"brand":"brand","model":"model","serialNumber":"serial","description":"desc"}';
    service.createLift("code", ["id1", "id2"], "brand", "model", "serial", "desc");
    expect(liftRouteSpy.createLift).toHaveBeenCalledWith(expectedData);
  });

  it("should call listLifts on LiftRoute when listLifts is called", () => {
    service.listLifts();
    expect(liftRouteSpy.listLifts).toHaveBeenCalled();
  });

  it("should call editLift on LiftRoute when editLift is called", () => {
    const expectedData = '{"floorIds":["id1","id2"],"brand":"brand","model":"model","serialNumber":"serial","description":"desc"}';
    service.editLift("id", ["id1", "id2"], "brand", "model", "serial", "desc");
    expect(liftRouteSpy.editLift).toHaveBeenCalledWith("id", expectedData);
  });
});
