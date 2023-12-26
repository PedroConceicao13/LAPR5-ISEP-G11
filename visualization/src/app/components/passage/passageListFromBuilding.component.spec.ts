import { TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';
import { PassageService } from '../../service/passage-service.service';
import {PassageListComponent} from "./passageListFromBuilding.component";
import PassageRoute from "../../routes/passage-route";


describe('PassageListComponent', () => {
  let component: PassageListComponent;
  let passageService: PassageService;
  let route: ActivatedRoute;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      providers: [
        PassageService,
        PassageRoute,
        {provide: ActivatedRoute, useValue: {snapshot: {paramMap: {get: () => 'building_code'}}}} ]
    }).compileComponents();

    passageService = TestBed.inject(PassageService);
    route = TestBed.inject(ActivatedRoute);
    component = new PassageListComponent(passageService, route);
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should call listPassages on component creation', () => {
    spyOn(passageService, 'listPassagesFromBuilding').and.callThrough();
    component = new PassageListComponent(passageService, route);
    expect(passageService.listPassagesFromBuilding).toHaveBeenCalled();
  });

  it('should set passageList on listPassages call', (done) => {
    const passages = [{
      passageId: 1,
      buildingCodeA: 'B1',
      floorNumberA: 1,
      buildingCodeB: 'B2',
      floorNumberB: 2}];
    spyOn(passageService, 'listPassagesFromBuilding').and.returnValue(Promise.resolve(passages));
    component.listPassages('building_code', 'building_code');
    setTimeout(() => {
      expect(component.passageList).toEqual(passages);
      done();
    }, 0);
  });

  it('should set showInformation to true when listPassages resolves with null', (done) => {
    spyOn(passageService, 'listPassagesFromBuilding').and.returnValue(Promise.resolve(null));
    component.listPassages('building_code', 'building_code');
    setTimeout(() => {
      expect(component.showInformation).toBeTrue();
      done();
    }, 0);
  });



  it('should handle error on listPassages call', (done) => {
    spyOn(console, 'error');
    const error = { message: 'Error occurred' };
    spyOn(passageService, 'listPassagesFromBuilding').and.returnValue(Promise.reject(error));
    component.listPassages('building_code', 'building_code');
    setTimeout(() => {
      expect(console.error).toHaveBeenCalledWith(error);
      done();
    }, 0);
  });
});
