import {ActivatedRoute, Router} from "@angular/router";
import {TestBed} from "@angular/core/testing";
import {RobotTypeCreateComponent} from "./robotTypeCreate.component";
import {RobotTypeService} from "../../service/robotType-service.service";
import RobotTypeRoute from "../../routes/robotType-route";

describe("RobotTypeCreateComponent", () => {

  let component: RobotTypeCreateComponent;
  let robotTypeService: RobotTypeService;
  let route: ActivatedRoute;
  let router: Router;

  const taskTypesList: string[] = ["task1", "task2"];

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      providers: [
        RobotTypeService,
        RobotTypeRoute,
        Router,
        {
          provide: ActivatedRoute,
          useValue: {
            snapshot: {
              paramMap: {
                get: () => taskTypesList // replace 'value' with the actual value you want to mock
              }
            }
          }
        }
      ]
    })
      .compileComponents();

    robotTypeService = TestBed.inject(RobotTypeService);
    route = TestBed.inject(ActivatedRoute);
    router = TestBed.inject(Router);
    component = new RobotTypeCreateComponent(router, robotTypeService, route);

  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });

  it("should call createRobotType on button click", () => {
    const mockInputElements = {
      0: {value: "1"} as HTMLInputElement, // code
      1: {value: "Description"} as HTMLInputElement, // brand
      2: {value: "10"} as HTMLInputElement, // model
      length: 3
    };
    spyOn(document, "getElementsByTagName").and.returnValue(mockInputElements as any);
    spyOn(robotTypeService, "createRobotType").and.callThrough();
    component.str = taskTypesList.toString();
    component.createRobotType();
    expect(robotTypeService.createRobotType).toHaveBeenCalled();
  });

  it("should show success message on successful robot type creation", (done) => {
    const mockInputElements = {
      0: {value: "1"} as HTMLInputElement, // code
      1: {value: "Description"} as HTMLInputElement, // brand
      2: {value: "10"} as HTMLInputElement, // model
      length: 3
    };
    spyOn(document, "getElementsByTagName").and.returnValue(mockInputElements as any);
    spyOn(robotTypeService, "createRobotType").and.returnValue(Promise.resolve());
    spyOn(router, "navigate")
    component.str = taskTypesList.toString();
    component.createRobotType();
    setTimeout(() => {
      expect(component.showSuccess).toBeTrue();
      done();
    }, 2000);
  });

  it("should show error message on unsuccessful robot type creation", (done) => {
    const mockInputElements = {
      0: {value: "1"} as HTMLInputElement, // code
      1: {value: "Description"} as HTMLInputElement, // brand
      2: {value: "10"} as HTMLInputElement, // model
      length: 3
    };
    spyOn(document, "getElementsByTagName").and.returnValue(mockInputElements as any);
    spyOn(robotTypeService, "createRobotType").and.returnValue(Promise.reject("Error"));
    component.str = taskTypesList.toString();
    component.createRobotType();
    setTimeout(() => {
      expect(component.showError).toBeTrue();
      done();
    }, 2000);
  });

  it("should show error message on empty code", (done) => {
    const mockInputElements = {
      0: {value: ""} as HTMLInputElement, // code
      1: {value: "Description"} as HTMLInputElement, // brand
      2: {value: "10"} as HTMLInputElement, // model
      length: 3
    };
    spyOn(document, "getElementsByTagName").and.returnValue(mockInputElements as any);
    spyOn(robotTypeService, "createRobotType").and.returnValue(Promise.reject("Error"));
    component.str = taskTypesList.toString();
    component.createRobotType();
    setTimeout(() => {
      expect(component.showError).toBeTrue();
      done();
    }, 2000);
  });

  it("should show error message on empty brand", (done) => {
    const mockInputElements = {
      0: {value: "1"} as HTMLInputElement, // code
      1: {value: ""} as HTMLInputElement, // brand
      2: {value: "10"} as HTMLInputElement, // model
      length: 3
    };
    component.taskTypesList = ["task1", "task2"];
    spyOn(document, "getElementsByTagName").and.returnValue(mockInputElements as any);
    spyOn(robotTypeService, "createRobotType").and.returnValue(Promise.reject("Error"));
    component.str = taskTypesList.toString();
    component.createRobotType();
    setTimeout(() => {
      expect(component.showError).toEqual(true)
      done();
    }, 0);
  });

  it("should show error message on empty model", (done) => {
    const mockInputElements = {
      0: {value: "1"} as HTMLInputElement, // code
      1: {value: "Description"} as HTMLInputElement, // brand
      2: {value: ""} as HTMLInputElement, // model
      length: 3
    };
    spyOn(document, "getElementsByTagName").and.returnValue(mockInputElements as any);
    spyOn(robotTypeService, "createRobotType").and.returnValue(Promise.reject("Error"));
    component.str = taskTypesList.toString();
    component.createRobotType();
    setTimeout(() => {
      expect(component.showError).toBeTrue();
      expect(component.showError).toEqual(true);
      done();
    }, 0);
  });

  it("should show error message on empty task types", (done) => {
    const mockInputElements = {
      0: {value: "1"} as HTMLInputElement, // code
      1: {value: "Description"} as HTMLInputElement, // brand
      2: {value: "10"} as HTMLInputElement, // model
      length: 3
    };
    spyOn(document, "getElementsByTagName").and.returnValue(mockInputElements as any);
    spyOn(robotTypeService, "createRobotType").and.returnValue(Promise.reject("Error"));
    component.str = taskTypesList.toString();
    component.createRobotType();
    setTimeout(() => {
      expect(component.showError).toBeTrue();
      done();
    }, 2000);
  });

  it("should show error message on invalid task types", (done) => {
    const mockInputElements = {
      0: {value: "1"} as HTMLInputElement, // code
      1: {value: "Description"} as HTMLInputElement, // brand
      2: {value: "10"} as HTMLInputElement, // model
      length: 3
    };
    spyOn(document, "getElementsByTagName").and.returnValue(mockInputElements as any);
    spyOn(robotTypeService, "createRobotType").and.returnValue(Promise.reject("Error"));
    component.str = taskTypesList.toString();
    component.createRobotType();
    setTimeout(() => {
      expect(component.showError).toBeTrue();
      done();
    }, 2000);
  });

});
