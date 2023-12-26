import { FloorEditComponent } from "./floorEdit.component";
import { FloorService } from "../../service/floor-service.service";
import {ActivatedRoute, Router} from "@angular/router";
import { fakeAsync, TestBed, tick } from "@angular/core/testing";
import FloorRoute from "../../routes/floor-route";

describe('FloorEditComponent', () => {

  let component: FloorEditComponent;
  let floorService: FloorService;
  let route: ActivatedRoute;
  let router: Router;

  const domain_id = "123123-456789-ff";

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      providers: [
        FloorService,
        FloorRoute,
        {
          provide: ActivatedRoute,
          useValue: {
            snapshot: {
              paramMap: {
                get: () => domain_id // replace 'value' with the actual value you want to mock
              }
            }
          }
        },
        {
          provide: Router,
          useValue: {
            navigate: jasmine.createSpy('navigate')
          }
        }
      ]
    })
      .compileComponents();

    floorService = TestBed.inject(FloorService);
    route = TestBed.inject(ActivatedRoute);
    router = TestBed.inject(Router);
    component = new FloorEditComponent(floorService, route, router);
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should call editFloor on button click', () => {
    const mockInputElements = {
      0: { value: "1" } as HTMLInputElement, // floorNumber
      1: { value: "Description" } as HTMLInputElement, // description
      2: { value: "10" } as HTMLInputElement, // length
      3: { value: "10" } as HTMLInputElement, // width
      length: 4
    };
    spyOn(document, "getElementsByTagName").and.returnValue(mockInputElements as any);
    spyOn(floorService, "editFloor").and.callThrough();
    component.editFloor();
    expect(floorService.editFloor).toHaveBeenCalled();
  });

  it('should show success message on successful floor edit', (done) => {
    const mockInputElements = {
      0: { value: "1" } as HTMLInputElement, // floorNumber
      1: { value: "Description" } as HTMLInputElement, // description
      2: { value: "10" } as HTMLInputElement, // length
      3: { value: "10" } as HTMLInputElement, // width
      length: 4
    };
    spyOn(document, "getElementsByTagName").and.returnValue(mockInputElements as any);
    spyOn(floorService, "editFloor").and.returnValue(Promise.resolve());
    component.editFloor();
    setTimeout(() => {
      expect(component.showSuccess).toBeTrue();
      done();
    }, 100);
  });

  it('should show error message on unsuccessful floor edit', (done) => {
    const mockInputElements = {
      0: { value: "1" } as HTMLInputElement, // floorNumber
      1: { value: "Description" } as HTMLInputElement, // description
      2: { value: "10" } as HTMLInputElement, // length
      3: { value: "10" } as HTMLInputElement, // width
      length: 4
    };
    spyOn(document, "getElementsByTagName").and.returnValue(mockInputElements as any);
    spyOn(floorService, "editFloor").and.returnValue(Promise.reject());
    component.editFloor();
    setTimeout(() => {
      expect(component.showError).toBeTrue();
      done();
    }, 100);
  });

  it('should show error message and hide it after timeout (floorEdit)', fakeAsync(() => {
    const message = 'Error occurred';
    component.showErrorMessage(message);
    expect(component.errorText).toEqual(message);
    expect(component.showError).toBeTrue();
    tick(3000);
    expect(component.showError).toBeFalse();
  }));


  it('should hide error message (floorEdit)', () => {
    component.showError = true;
    component.hideError();
    expect(component.showError).toBeFalse();
  });

});
