import {fakeAsync, TestBed, tick} from '@angular/core/testing';
import { BuildingService } from '../../service/building-service.service';
import { PassageSelectBuildingsComponent } from './passageSelectBuildings.component';
import BuildingRoute from "../../routes/building-route";

describe('PassageSelectBuildingsComponent', () => {
  let component: PassageSelectBuildingsComponent;
  let buildingService: BuildingService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      providers: [ BuildingService, BuildingRoute ]
    }).compileComponents();

    buildingService = TestBed.inject(BuildingService);
    component = new PassageSelectBuildingsComponent(buildingService);
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should call listBuildings on component creation', () => {
    spyOn(buildingService, 'listBuildings').and.callThrough();
    component = new PassageSelectBuildingsComponent(buildingService);
    expect(buildingService.listBuildings).toHaveBeenCalled();
  });

  it('should set buildingList on listBuildings call in passageSelectBuildings', (done) => {
    const buildings = [{
      buildingCode: 'B1',
      name: 'Building 1',
      maxLength: 10,
      maxWidth: 10,
      description: 'Description'
    }];
    spyOn(buildingService, 'listBuildings').and.returnValue(Promise.resolve(buildings));
    component.listBuildings();
    setTimeout(() => {
      expect(component.buildingList).toEqual(buildings);
      done();
    }, 0);
  });

  it('should handle error on listBuildings call', (done) => {
    spyOn(console, 'error');
    const error = { message: 'Error occurred' };
    spyOn(buildingService, 'listBuildings').and.returnValue(Promise.reject(error));
    component.listBuildings();
    setTimeout(() => {
      expect(component.showError).toBeTrue();
      expect(component.errorText).toEqual(error.message);
      done();
    }, 0);
  });

  it('should toggle selection of buildings', () => {
    const building = {
      buildingCode: 'B1',
      name: 'Building 1',
      maxLength: 10,
      maxWidth: 10,
      description: 'Description'
    };
    component.toggleSelection(building);
    expect(component.selectedBuildings).toContain(building);
    component.toggleSelection(building);
    expect(component.selectedBuildings).not.toContain(building);
  });

  it('should not allow more than two buildings to be selected', () => {
    const building1 = {buildingCode: 'B1', name: 'Building 1'};
    const building2 = {buildingCode: 'B2', name: 'Building 2'};
    const building3 = {buildingCode: 'B3', name: 'Building 3'};
    component.toggleSelection(building1);
    component.toggleSelection(building2);
    spyOn(component, 'showErrorMessage');
    component.toggleSelection(building3);
    expect(component.showErrorMessage).toHaveBeenCalledWith('You can only select 2 floors at a time');
  });

  it('should correctly check if a building is selected', () => {
    const building = {
      buildingCode: 'B1',
      name: 'Building 1',
      maxLength: 10,
      maxWidth: 10,
      description: 'Description'
    };
    component.selectedBuildings.push(building);
    expect(component.isCardSelected(building)).toBeTrue();
  });

  it('should correctly check if choose is disabled', () => {
    const building1 = {
      buildingCode: 'B1',
      name: 'Building 1',
      maxLength: 10,
      maxWidth: 10,
      description: 'Description'
    };
    const building2 = {
      buildingCode: 'B2',
      name: 'Building 2',
      maxLength: 10,
      maxWidth: 10,
      description: 'Description'
    };
    component.selectedBuildings.push(building1, building2);
    expect(component.isChooseDisabled()).toBeFalse();
  });

  it('should show error message and hide it after timeout in passageSelectBuildings', fakeAsync(() => {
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
