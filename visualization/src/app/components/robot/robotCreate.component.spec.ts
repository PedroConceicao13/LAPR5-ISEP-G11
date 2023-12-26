import { RobotCreateComponent } from "./robotCreate.component";
import { RobotService } from "../../service/robot-service.service";
import { ActivatedRoute, Router } from "@angular/router";
import { fakeAsync, TestBed, tick } from "@angular/core/testing";
import RobotRoute from "../../routes/robot-route";

describe('RobotCreateComponent', () => {
  let component: RobotCreateComponent;
  let robotService: RobotService;
  let route: ActivatedRoute;
  let router: Router;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        RobotService,
        RobotRoute,
        {
          provide: ActivatedRoute,
          useValue: {
            snapshot: {
              paramMap: {
                get: () => 'codigo'
              }
            },
          }
        },
        {
          provide: Router,
          useValue: {
            navigate: jasmine.createSpy('navigate')
          }
        }
      ]
    });

    robotService = TestBed.inject(RobotService);
    route = TestBed.inject(ActivatedRoute);
    router = TestBed.inject(Router);
    component = new RobotCreateComponent(robotService, route, router);
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should call createRobot', () => {
    spyOn(component, 'createRobot');
    component.createRobot();
    expect(component.createRobot).toHaveBeenCalled();
  });

  it('should create a robot on createRobot call success',fakeAsync(() => {
    const mockInputElements = {
      0: { value: 'nickname' } as HTMLInputElement, // nickname
      1: { value: 'serialNumber' } as HTMLInputElement, // serialNumber
      2: { value: 'code' } as HTMLInputElement, // code
      length: 3
    }

    spyOn(document, 'getElementsByTagName').and.returnValue(mockInputElements as any);
    spyOn(robotService, 'createRobot').and.returnValue(Promise.resolve());
    component.createRobot();

    expect(robotService.createRobot).toHaveBeenCalled();
    tick(2000);
    expect(router.navigate).toHaveBeenCalled();
  }));

  it('should call showErrorMessage on createRobot call error', fakeAsync(() => {
    const mockInputElements = {
      0: { value: 'nickname' } as HTMLInputElement, // nickname
      1: { value: 'serialNumber' } as HTMLInputElement, // serialNumber
      2: { value: 'code' } as HTMLInputElement, // code
      length: 3
    }

    spyOn(document, 'getElementsByTagName').and.returnValue(mockInputElements as any);
    spyOn(robotService, 'createRobot').and.returnValue(Promise.reject('error'));
    spyOn(component, 'showErrorMessage');
    component.createRobot();

    tick();
    expect(component.showErrorMessage).toHaveBeenCalled();
  }));

  it('should call showErrorMessage', () => {
    spyOn(component, 'showErrorMessage');
    component.showErrorMessage('error');
    expect(component.showErrorMessage).toHaveBeenCalled();
  });

  it('should show error message when showErrorMessage is called', fakeAsync(() => {
    spyOn(component, 'showErrorMessage').and.callThrough();
    component.showErrorMessage('error');
    expect(component.showErrorMessage).toHaveBeenCalled();
    expect(component.showError).toBeTruthy();
    expect(component.errorText).toBe('error');
    tick(3000);
    expect(component.showError).toBeFalsy();
  }));

  it('should call hideError', () => {
    spyOn(component, 'hideError');
    component.hideError();
    expect(component.hideError).toHaveBeenCalled();
  });

  it('should hide error after hideError call', fakeAsync(() => {
    spyOn(component, 'hideError').and.callThrough();
    component.hideError();
    tick();
    expect(component.hideError).toHaveBeenCalled();
    expect(component.showError).toBeFalsy();
  }));
});
