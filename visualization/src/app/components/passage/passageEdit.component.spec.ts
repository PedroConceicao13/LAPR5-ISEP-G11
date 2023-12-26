import {fakeAsync, TestBed, tick} from '@angular/core/testing';

import {ActivatedRoute, Router} from '@angular/router';
import { FloorService } from '../../service/floor-service.service';
import { PassageService } from '../../service/passage-service.service';
import {PassageEditComponent} from "./passageEdit.component";
import { Floor } from "../../model/floor";
import FloorRoute from "../../routes/floor-route";
import PassageRoute from "../../routes/passage-route";

describe('PassageEditComponent', () => {
  let component: PassageEditComponent;
  let floorService: FloorService;
  let passageService: PassageService;
  let route: ActivatedRoute;
  let router: Router;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      providers: [
        FloorService,
        FloorRoute,
        PassageService,
        PassageRoute,
        {provide: ActivatedRoute,
        useValue:
          {snapshot:
              {paramMap:
                  {get: () => 'passage_id'}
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
    passageService = TestBed.inject(PassageService);
    route = TestBed.inject(ActivatedRoute);
    router = TestBed.inject(Router);
    component = new PassageEditComponent(passageService, floorService, route, router);
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should call listFloors on component creation', () => {
    spyOn(floorService, 'listFloors').and.callThrough();
    component = new PassageEditComponent(passageService, floorService, route, router);
    expect(floorService.listFloors).toHaveBeenCalled();
  });

  it('should assign floorList when listFloors resolves', fakeAsync(() => {
    const floorList = [{id: 1, name: 'Floor 1'} as unknown as Floor, {id: 2, name: 'Floor 2'} as unknown as Floor];
    spyOn(floorService, 'listFloors').and.returnValue(Promise.resolve(floorList));
    component.listFloors();
    tick();
    expect(component.floorList).toEqual(floorList);
  }));

  it('should log error when listFloors rejects', fakeAsync(() => {
    const error = 'Error occurred';
    spyOn(floorService, 'listFloors').and.returnValue(Promise.reject(error));
    spyOn(console, 'log');
    component.listFloors();
    tick();
    expect(console.log).toHaveBeenCalledWith(error);
  }));

  it('should call editPassage with correct parameters when both floors are selected', async () => {
    const passageId = 'passage_id';
    const floorA = 'Floor 1';
    const floorB = 'Floor 2';
    const selectElements = [{value: floorA}, {value: floorB}];
    // @ts-ignore
    spyOn(document, 'getElementsByTagName').and.returnValue(selectElements);
    spyOn(passageService, 'editPassage').and.returnValue(Promise.resolve());
    await component.editPassage();
    expect(passageService.editPassage).toHaveBeenCalledWith(passageId, floorA, floorB);
  });

  it('should call showErrorMessage when editPassage rejects', async () => {
    const floorA = 'Floor 1';
    const floorB = 'Floor 2';
    const error = 'Error occurred';
    const selectElements = [{value: floorA}, {value: floorB}];
    // @ts-ignore
    spyOn(document, 'getElementsByTagName').and.returnValue(selectElements);
    spyOn(passageService, 'editPassage').and.returnValue(Promise.reject(error));
    spyOn(component, 'showErrorMessage');
    try {
      await component.editPassage();
    } catch (err) {
      expect(component.showErrorMessage).toHaveBeenCalledWith(error);
    }
  });

  it('should show error message and hide it after timeout', fakeAsync(() => {
    const message = 'Error occurred';
    component.showErrorMessage(message);
    expect(component.errorText).toEqual(message);
    expect(component.showError).toBeTrue();
    tick(3000);
    expect(component.showError).toBeFalse();
  }));

  it('should hide error message', () => {
    component.showError = true;
    component.hideError();
    expect(component.showError).toBeFalse();
  });

});
