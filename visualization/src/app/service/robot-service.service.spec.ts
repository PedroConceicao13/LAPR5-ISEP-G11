import { TestBed } from '@angular/core/testing';
import {RobotService} from "./robot-service.service";
import RobotRoute from "../routes/robot-route";

describe('RobotService', () => {
  let robotService: RobotService;
  let robotRouteSpy: jasmine.SpyObj<RobotRoute>;

  beforeEach(() => {
    const spy = jasmine.createSpyObj('RobotRoute', ['createRobot', 'listRobots', 'disableRobot']);

    TestBed.configureTestingModule({
      providers: [RobotService, { provide: RobotRoute, useValue: spy }]
    });

    robotRouteSpy = TestBed.inject(RobotRoute) as jasmine.SpyObj<RobotRoute>;
    robotService = TestBed.inject(RobotService);
  });

  it('should be created', () => {
    expect(robotService).toBeTruthy();
  });

  it('should call createRobot on RobotRoute when createRobot is called', () => {
    const expectedData = '{"nickname":"name","serialNumber":"123","code":"456","description":"desc","robotTypeCode":null}';
    robotService.createRobot('name', '123', '456', 'desc', null);
    expect(robotRouteSpy.createRobot).toHaveBeenCalledWith(expectedData);
  });

  it('should call listRobots on RobotRoute when listRobots is called', () => {
    robotService.listRobots();
    expect(robotRouteSpy.listRobots).toHaveBeenCalled();
  });

  it('should call disableRobot on RobotRoute when disableRobot is called', () => {
    const robotCode = 'robotCode';
    robotService.disableRobot(robotCode);
    expect(robotRouteSpy.disableRobot).toHaveBeenCalledWith(robotCode);
  });
});
