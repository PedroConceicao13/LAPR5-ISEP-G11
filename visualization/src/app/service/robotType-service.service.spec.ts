import { RobotTypeService } from "./robotType-service.service";
import RobotTypeRoute from "../routes/robotType-route";
import {TestBed} from "@angular/core/testing";

describe('RobotTypeService', () => {
  let service: RobotTypeService;
  let robotTypeRouteSpy: jasmine.SpyObj<RobotTypeRoute>;

  beforeEach(() => {
    const spy = jasmine.createSpyObj('RobotTypeRoute', ['createRobotType', 'listRobotTypes']);

    TestBed.configureTestingModule({
      providers: [RobotTypeService, { provide: RobotTypeRoute, useValue: spy }]
    });

    robotTypeRouteSpy = TestBed.inject(RobotTypeRoute) as jasmine.SpyObj<RobotTypeRoute>;
    service = TestBed.inject(RobotTypeService);
  });

  it('should create', () => {
    expect(service).toBeTruthy();
  });

  it('should call createRobotType on RobotTypeRoute when createRobotType is called', () => {
    const expectedData = '{"code":"code","brand":"brand","model":"model","taskType":["taskType1","taskType2"]}';
    service.createRobotType("code", "brand", "model", ["taskType1", "taskType2"]);
    expect(robotTypeRouteSpy.createRobotType).toHaveBeenCalledWith(expectedData);
  });

  it('should call listRobotTypes on RobotTypeRoute when listRobotTypes is called', () => {
    service.listRobotTypes();
    expect(robotTypeRouteSpy.listRobotTypes).toHaveBeenCalled();
  });
});
