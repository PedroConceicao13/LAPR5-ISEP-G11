import { RobotTypeService } from "../../service/robotType-service.service";
import { ListRobotTypeComponent } from "./listRobotTypes.component";
import { fakeAsync, TestBed, tick } from "@angular/core/testing";
import {RobotType} from "../../model/robotType";
import RobotTypeRoute from "../../routes/robotType-route";

describe('ListRobotTypeComponent', () => {
  let component: ListRobotTypeComponent;
  let robotTypeService: RobotTypeService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [RobotTypeService, RobotTypeRoute]
    });

    robotTypeService = TestBed.inject(RobotTypeService);
    component = new ListRobotTypeComponent(robotTypeService);
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should call list robot types', () => {
    const spy = spyOn(robotTypeService, 'listRobotTypes').and.callThrough();
    component.listRobotTypes();
    expect(spy).toHaveBeenCalled();
  });

  it('should fill robotTypeList after listRobotTypes call', fakeAsync(() => {
    const robotTypeList : RobotType[] = [{
      domainId: '1',
      code: '1',
      brand: 'brand',
      model: 'model',
      taskType: ['taskType']
    }];
    spyOn(robotTypeService, 'listRobotTypes').and.returnValue(Promise.resolve(robotTypeList));
    component.listRobotTypes();
    tick();
    expect(component.robotTypeList).toEqual(robotTypeList);
  }));

  it('should log error when listRobotTypes fails', fakeAsync(() => {
    const error = 'error';
    spyOn(robotTypeService, 'listRobotTypes').and.returnValue(Promise.reject(error));
    spyOn(console, 'error');
    component.listRobotTypes();
    tick();
    expect(console.error).toHaveBeenCalledWith(error);
  }));
});
