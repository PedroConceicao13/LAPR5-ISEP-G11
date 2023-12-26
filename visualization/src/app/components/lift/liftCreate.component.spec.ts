import { LiftService } from "../../service/lift-service.service";
import { LiftCreateComponent } from "./liftCreate.component";
import { ActivatedRoute, Router } from "@angular/router";
import { fakeAsync, TestBed, tick } from "@angular/core/testing";
import { of } from "rxjs";
import LiftRoute from "../../routes/lift-route";

describe("LiftCreateComponent", () => {
  let liftService: LiftService;
  let route: ActivatedRoute;
  let router: Router;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        LiftService,
        LiftRoute,
        {
          provide: ActivatedRoute,
          useValue: {
            params: of({
              buildingCode: 'codigo',
              floorList: 'floor1,floor2,floor3'
            })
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

    liftService = TestBed.inject(LiftService);
    route = TestBed.inject(ActivatedRoute);
    router = TestBed.inject(Router);
  });

  it("should create", () => {
    const component = new LiftCreateComponent(liftService, route, router);
    expect(component).toBeTruthy();
  });

  it('should define buildingCode correctly', () => {
    const component = new LiftCreateComponent(liftService, route, router);
    expect(component.buildingCode).toBe('codigo');
    expect(component.str).toBe('floor1,floor2,floor3');
  });

  it('should split str into floorIds correctly', () => {
    fakeAsync(() => {
      const component = new LiftCreateComponent(liftService, route, router);
      tick();
      expect(component.floorIds).toEqual(['floor1', 'floor2', 'floor3']);
    })
  });

  it('should show error message when brand is not empty and model is empty', () => {
    const mockInputElements = {
      0: { value: 'marca' } as HTMLInputElement,
      1: { value: '' } as HTMLInputElement,
      length: 2
    };
    spyOn(document, 'getElementsByTagName').and.returnValue(mockInputElements as any);
    const component = new LiftCreateComponent(liftService, route, router);
    component.createLift();
    expect(component.showError).toBe(true);
    expect(component.errorText).toBe('Model is required');
  });

  it('should call liftService.createLift with correct parameters', () => {
    const mockInputElements = {
      0: { value: 'marca' } as HTMLInputElement,
      1: { value: 'modelo' } as HTMLInputElement,
      2: { value: '123' } as HTMLInputElement,
      3: { value: 'descrição' } as HTMLInputElement,
      length: 4
    };
    spyOn(document, 'getElementsByTagName').and.returnValue(mockInputElements as any);
    spyOn(liftService, 'createLift').and.callThrough();
    const component = new LiftCreateComponent(liftService, route, router);
    component.createLift();
    expect(liftService.createLift).toHaveBeenCalled();
  });

  it('should show success message when service returns success', fakeAsync(() => {
    const mockInputElements = {
      0: { value: 'marca' } as HTMLInputElement,
      1: { value: 'modelo' } as HTMLInputElement,
      2: { value: '123' } as HTMLInputElement,
      3: { value: 'descrição' } as HTMLInputElement,
      length: 4
    };
    spyOn(document, 'getElementsByTagName').and.returnValue(mockInputElements as any);
    spyOn(liftService, 'createLift').and.returnValue(Promise.resolve());
    const component = new LiftCreateComponent(liftService, route, router);
    component.createLift();
    expect(liftService.createLift).toHaveBeenCalled();
    tick(2000);
    expect(router.navigate).toHaveBeenCalled();
  }));

  it('should show error message and hide it after timeout (floorCreate)', fakeAsync(() => {
    const message = 'Error occurred';
    const component = new LiftCreateComponent(liftService, route, router);
    component.showErrorMessage(message);
    expect(component.errorText).toEqual(message);
    expect(component.showError).toBeTrue();
    tick(3000);
    expect(component.showError).toBeFalse();
  }));

  it('should hide error message (floorCreate)', () => {
    const component = new LiftCreateComponent(liftService, route, router);
    component.showError = true;
    component.hideError();
    expect(component.showError).toBeFalse();
  });

  it('should show error message when service returns error', (done) => {
    const mockInputElements = {
      0: { value: 'marca' } as HTMLInputElement,
      1: { value: 'modelo' } as HTMLInputElement,
      2: { value: '123' } as HTMLInputElement,
      3: { value: 'descrição' } as HTMLInputElement,
      length: 4
    };

    spyOn(document, 'getElementsByTagName').and.returnValue(mockInputElements as any);

    const errorMsg = 'error';
    spyOn(liftService, 'createLift').and.returnValue(Promise.reject(errorMsg));

    const component = new LiftCreateComponent(liftService, route, router);
    component.createLift();

    setTimeout(() => {
      expect(liftService.createLift).toHaveBeenCalled();
      expect(component.errorText).toEqual(errorMsg);
      done();
    }, 0);
  });
});
