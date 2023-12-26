import {RobotComponent} from "./robot.component";
import {RobotService} from "../../service/robot-service.service";
import {fakeAsync, TestBed, tick} from "@angular/core/testing";
import {Router} from "@angular/router";
import {Robot} from "../../model/robot";
import RobotRoute from "../../routes/robot-route";

describe('RobotComponent', () => {
  let component: RobotComponent;
  let robotService: RobotService;
  let router: Router;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        RobotService,
        RobotRoute,
        {
          provide: Router,
          useValue: {
            navigate: jasmine.createSpy('navigate'),
            navigateByUrl: jasmine.createSpy('navigateByUrl').and.returnValue(Promise.resolve(true)),
            url: '/current-url'
          }
        }
      ]
    }).compileComponents();

    robotService = TestBed.inject(RobotService);
    router = TestBed.inject(Router);
    component = new RobotComponent(robotService, router);
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should call listRobots', () => {
    spyOn(component, 'listRobots');
    component.listRobots();
    expect(component.listRobots).toHaveBeenCalled();
  });

  it("should set robotList on listRobots call success", function () {
    const robots: Robot[] = [{
      nickname: 'nickname',
      serialNumber: 'serialNumber',
      code: 'code',
      description: 'description',
      status: 'status',
      robotTypeCode: 'robotTypeCode'
    }];

    spyOn(robotService, 'listRobots').and.returnValue(Promise.resolve(robots));
    component.listRobots();
    setTimeout(() => {
      expect(component.robotList).toEqual(robots);
    }, 0);
  });

  it("should call console.error on listRobots call failure", fakeAsync(() => {
    const error = 'error';

    spyOn(robotService, 'listRobots').and.returnValue(Promise.reject(error));
    component.listRobots();
    spyOn(console, 'error');

    tick();
    expect(console.error).toHaveBeenCalledWith(error);
  }));

  it('should call disableRobot', () => {
    spyOn(component, 'disableRobot');
    component.disableRobot('123');
    expect(component.disableRobot).toHaveBeenCalled();
  });

  it('should call disableRobot and refresh the page', fakeAsync(() => {
    const robotCode = '123';
    spyOn(robotService, 'disableRobot');

    component.disableRobot(robotCode);

    tick();

    expect(robotService.disableRobot).toHaveBeenCalledWith(robotCode);
    expect(router.navigateByUrl).toHaveBeenCalledWith('/', {skipLocationChange: true});
    expect(router.navigate).toHaveBeenCalledWith(['/current-url']);
  }));
});
