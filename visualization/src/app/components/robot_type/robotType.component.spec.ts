import {TestBed} from "@angular/core/testing";
import {RobotTypeService} from "../../service/robotType-service.service";
import {RobotTypeComponent} from "./robotType.component";
import {RobotType} from "../../model/robotType";
import RobotTypeRoute from "../../routes/robotType-route";

describe("RobotTypeComponent", () => {
  let component: RobotTypeComponent;
  let robotTypeService: RobotTypeService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      providers: [RobotTypeService, RobotTypeRoute]
    })
      .compileComponents();

    robotTypeService = TestBed.inject(RobotTypeService);
    component = new RobotTypeComponent(robotTypeService);
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });

  it("should call listRobotTypes on component creation", () => {
    spyOn(robotTypeService, "listRobotTypes").and.callThrough();
    component = new RobotTypeComponent(robotTypeService);
    expect(robotTypeService.listRobotTypes).toHaveBeenCalled();
  });

  it("should set robotTypeList on listRobotTypes call", (done) => {
    const robotTypes = [{
      code: "testCode",
      brand: "Test",
      model: "ModelT",
      taskType: ["SURVEILLANCE"]
    } as unknown as RobotType];
    spyOn(robotTypeService, "listRobotTypes").and.returnValue(Promise.resolve(robotTypes));
    component.listRobotTypes();
    setTimeout(() => {
      expect(component.robotTypeList).toEqual(robotTypes);
      done();
    }, 0);
  });

  it("should handle error on robotTypeList call", (done) => {
    const error = {message: "Error occurred"};
    spyOn(robotTypeService, "listRobotTypes").and.returnValue(Promise.reject(error));
    spyOn(console, "error");
    component.listRobotTypes();
    setTimeout(() => {
      expect(console.error).toHaveBeenCalledWith(error);
      done();
    }, 0);
  });

});
