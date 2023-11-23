import { ActivatedRoute, Router } from "@angular/router";
import { fakeAsync, TestBed, tick } from "@angular/core/testing";
import { FloorCreateComponent } from "./floorCreate.component";
import { FloorService } from "../service/floor-service.service";
import { Location } from "@angular/common";


describe("FloorCreateComponent", () => {

  let component: FloorCreateComponent;
  let floorService: FloorService;
  let route: ActivatedRoute;
  let router: Router;

  const mockBuildingCode = "B1";

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      providers: [
        FloorService,
        {
          provide: ActivatedRoute,
          useValue: {
            snapshot: {
              paramMap: {
                get: (key: string) => mockBuildingCode // replace 'value' with the actual value you want to mock
              }
            }
          }
        },
        {
          provide: Router,
          useValue: {
            navigate: jasmine.createSpy("navigate")
          }
        }
      ]
    })
      .compileComponents();

    floorService = TestBed.inject(FloorService);
    route = TestBed.inject(ActivatedRoute);
    router = TestBed.inject(Router);
    component = new FloorCreateComponent(floorService, route, router);
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });

  it("should call createFloor on button click", () => {
    const mockInputElements = {
      0: { value: "1" } as HTMLInputElement, // floorNumber
      1: { value: "Description" } as HTMLInputElement, // description
      2: { value: "10" } as HTMLInputElement, // length
      3: { value: "10" } as HTMLInputElement, // width
      length: 4
    };
    spyOn(document, "getElementsByTagName").and.returnValue(mockInputElements as any);
    spyOn(floorService, "createFloor").and.callThrough();
    component.createFloor();
    expect(floorService.createFloor).toHaveBeenCalled();
  });

  it("should show success message on successful floor creation", (done) => {
    const mockInputElements = {
      0: { value: "1" } as HTMLInputElement, // floorNumber
      1: { value: "Description" } as HTMLInputElement, // description
      2: { value: "10" } as HTMLInputElement, // length
      3: { value: "11" } as HTMLInputElement, // width
      length: 4
    };
    spyOn(document, "getElementsByTagName").and.returnValue(mockInputElements as any);
    spyOn(floorService, "createFloor").and.returnValue(Promise.resolve());
    component.createFloor();
    setTimeout(() => {
      expect(floorService.createFloor).toHaveBeenCalledWith(1, 10, 11, mockBuildingCode, "Description");
      expect(component.showSuccess).toEqual(true);
      done();
    }, 0);
  });

  it("should show error message on unsuccessful floor creation", (done) => {
    const mockInputElements = {
      0: { value: "1" } as HTMLInputElement, // floorNumber
      1: { value: "Description" } as HTMLInputElement, // description
      2: { value: "" } as HTMLInputElement, // length
      3: { value: "11" } as HTMLInputElement, // width
      length: 4
    };
    spyOn(document, "getElementsByTagName").and.returnValue(mockInputElements as any);
    spyOn(floorService, "createFloor").and.returnValue(Promise.reject());
    component.createFloor();
    setTimeout(() => {
      expect(floorService.createFloor).toHaveBeenCalledWith(1, 0, 11, mockBuildingCode, "Description");
      expect(component.showSuccess).toEqual(false);
      expect(component.showError).toEqual(true);
      done();
    }, 0);
  });

  it("should show alert and return if floorNumber, length, or width is not a number", () => {
    const mockInputElements = {
      0: { value: "not a number" } as HTMLInputElement, // floorNumber
      1: { value: "Description" } as HTMLTextAreaElement, // description
      2: { value: "10" } as HTMLInputElement, // length
      3: { value: "10" } as HTMLInputElement, // width
      length: 4
    };
    spyOn(document, "getElementsByTagName").and.returnValue(mockInputElements as any);
    const alertSpy = spyOn(window, "alert");
    component.createFloor();
    expect(alertSpy).toHaveBeenCalledWith("Please fill in all mandatory fields");
  });

  it('should show error message and hide it after timeout (floorCreate)', fakeAsync(() => {
    const message = 'Error occurred';
    component.showErrorMessage(message);
    expect(component.errorText).toEqual(message);
    expect(component.showError).toBeTrue();
    tick(3000);
    expect(component.showError).toBeFalse();
  }));


  it('should hide error message (floorCreate)', () => {
    component.showError = true;
    component.hideError();
    expect(component.showError).toBeFalse();
  });
});
