import { LiftEditComponent } from "./liftEdit.component";
import { LiftService } from "../../service/lift-service.service";
import { ActivatedRoute, Router } from "@angular/router";
import { fakeAsync, TestBed, tick } from "@angular/core/testing";
import { of } from "rxjs";
import LiftRoute from "../../routes/lift-route";

describe("LiftEditComponent", () => {
  let component: LiftEditComponent;
  let liftService: LiftService;
  let route: ActivatedRoute;
  let router: Router;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      providers: [
        LiftService,
        LiftRoute,
        {
          provide: ActivatedRoute,
          useValue: {
            params: of({
              buildingCode: "codigo",
              floorList: "floor1,floor2,floor3"
            })
          }
        },
        {
          provide: Router,
          useValue: {
            navigate: jasmine.createSpy("navigate")
          }
        }
      ]
    }).compileComponents();

    liftService = TestBed.inject(LiftService);
    route = TestBed.inject(ActivatedRoute);
    router = TestBed.inject(Router);
    component = new LiftEditComponent(liftService, route, router);
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });

  it("should show error message when brand is not empty and model is empty", () => {
    const mockInputElements = {
      0: { value: "marca" } as HTMLInputElement,
      1: { value: "" } as HTMLInputElement,
      2: { value: "123" } as HTMLInputElement,
      3: { value: "descrição" } as HTMLInputElement,
      length: 4
    };
    spyOn(document, "getElementsByTagName").and.returnValue(mockInputElements as any);
    component.editLift();
    expect(component.showError).toBe(true);
    expect(component.errorText).toBe("Model is required");
  });

  it("should show error message when less than 2 floors are selected", () => {
    const mockInputElements = {
      0: { value: "marca" } as HTMLInputElement,
      1: { value: "modelo" } as HTMLInputElement,
      2: { value: "123" } as HTMLInputElement,
      3: { value: "descrição" } as HTMLInputElement,
      length: 4
    };
    spyOn(document, "getElementsByTagName").and.returnValue(mockInputElements as any);
    component.str = "floor1";
    component.editLift();
    expect(component.showError).toBe(true);
    expect(component.errorText).toBe("The lift must have at least 2 floors!");
  });

  it("should call liftService.editLift with correct parameters when 3 floors are selected", fakeAsync(() => {
    const mockInputElements = {
      0: { value: "marca" } as HTMLInputElement, // brand
      1: { value: "modelo" } as HTMLInputElement, // model
      2: { value: "123" } as HTMLInputElement, // serialNumber
      3: { value: "descrição" } as HTMLInputElement, // description
      length: 4
    };
    spyOn(document, "getElementsByTagName").and.returnValue(mockInputElements as any);
    spyOn(liftService, "editLift").and.returnValue(Promise.resolve());
    component.editLift();
    tick();
    expect(liftService.editLift).toHaveBeenCalledWith(component.domain_id, ["floor1", "floor2", "floor3"], "marca", "modelo", "123", "descrição");
    expect(component.showSuccess).toBeTrue();
    tick(2000);
    expect(router.navigate).toHaveBeenCalledWith(["/lift"]);
  }));

  it("should call showErrorMessage when editLift rejects", async () => {
    const mockInputElements = {
      0: { value: "marca" } as HTMLInputElement,
      1: { value: "modelo" } as HTMLInputElement,
      2: { value: "123" } as HTMLInputElement,
      3: { value: "descrição" } as HTMLInputElement,
      length: 4
    };
    spyOn(document, "getElementsByTagName").and.returnValue(mockInputElements as any);
    const error = "Error occurred";
    spyOn(liftService, "editLift").and.returnValue(Promise.reject(error));
    spyOn(component, "showErrorMessage");
    try {
      await component.editLift();
    } catch (err) {
      expect(component.showErrorMessage).toHaveBeenCalledWith(error);
    }
  });

  it("should show error message and hide it after timeout", fakeAsync(() => {
    const message = "Error occurred";
    component.showErrorMessage(message);
    expect(component.errorText).toEqual(message);
    expect(component.showError).toBeTrue();
    tick(3000);
    expect(component.showError).toBeFalse();
  }));

  it("should hide error message", () => {
    component.showError = true;
    component.hideError();
    expect(component.showError).toBeFalse();
  });
});
