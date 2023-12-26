import {fakeAsync, TestBed, tick} from "@angular/core/testing";
import {PassageService} from "../../service/passage-service.service";
import {FloorService} from "../../service/floor-service.service";
import {PassageCreateComponent} from "./passageCreate.component";
import {Router} from "@angular/router";
import {Floor} from "../../model/floor";
import PassageRoute from "../../routes/passage-route";
import FloorRoute from "../../routes/floor-route";

describe("PassageCreateComponent", () => {
  let component: PassageCreateComponent;
  let passageService: PassageService;
  let floorService: FloorService;
  let router: Router;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      providers: [PassageService, PassageRoute, FloorService, FloorRoute, Router]
    })
      .compileComponents();

    passageService = TestBed.inject(PassageService);
    floorService = TestBed.inject(FloorService);
    router = TestBed.inject(Router);
    component = new PassageCreateComponent(passageService, floorService, router);
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });

  it("should call listFloors on component creation", () => {
    spyOn(floorService, "listFloors").and.callThrough();
    component = new PassageCreateComponent(passageService, floorService, router);
    expect(floorService.listFloors).toHaveBeenCalled();
  });

  it("should set floorList on listFloors call", (done) => {
    const floors = [{
      domain_id: 1,
      buildingCode: 'B1',
      floorNumber: 1,
      length: 10,
      width: 10,
      description: 'Floor 1',
      passages: []
    } as Floor];
    spyOn(floorService, "listFloors").and.returnValue(Promise.resolve(floors));
    component.listFloors();
    setTimeout(() => {
      expect(component.floorList).toEqual(floors);
      done();
    }, 0);
  });

  it("should handle error on listFloors call", (done) => {
    const error = {message: "Error occurred"};
    spyOn(floorService, "listFloors").and.returnValue(Promise.reject(error));
    spyOn(component, "showErrorMessage");
    component.listFloors();
    setTimeout(() => {
      expect(component.showErrorMessage).toHaveBeenCalledWith(error.message);
      done();
    }, 0);
  });
  it("should toggle selection of floors", () => {
    const floor = {
      domain_id: 1,
      buildingCode: 'B1',
      floorNumber: 1,
      length: 10,
      width: 10,
      description: 'Floor 1',
      passages: []
    } as Floor;
    component.toggleSelection(floor);
    expect(component.selectedFloors).toContain(floor);
    component.toggleSelection(floor);
    expect(component.selectedFloors).not.toContain(floor);
  });

  it("should not allow more than two floors to be selected", () => {
    const floor1 = {buildingCode: "B1", floorNumber: "F1"};
    const floor2 = {buildingCode: "B2", floorNumber: "F2"};
    const floor3 = {buildingCode: "B3", floorNumber: "F3"};
    component.toggleSelection(floor1);
    component.toggleSelection(floor2);
    spyOn(component, "showErrorMessage");
    component.toggleSelection(floor3);
    expect(component.showErrorMessage).toHaveBeenCalledWith("You can only select 2 floors at a time");
  });

  it("should create a passage when two floors are selected", (done) => {
    const floor1 = {
      domain_id: 1,
      buildingCode: 'B1',
      floorNumber: 1,
      length: 10,
      width: 10,
      description: 'Floor 1',
      passages: []
    } as Floor;
    const floor2 = {
      domain_id: 2,
      buildingCode: 'B2',
      floorNumber: 2,
      length: 10,
      width: 10,
      description: 'Floor 2',
      passages: []
    } as Floor;
    component.selectedFloors = [floor1, floor2];
    spyOn(passageService, "createPassage").and.returnValue(Promise.resolve());
    component.createPassage();
    setTimeout(() => {
      expect(passageService.createPassage).toHaveBeenCalledWith(floor1, floor2);
      done();
    }, 0);
  });

  it("should show error message when less than two floors are selected", () => {
    const floor1 = {buildingCode: "B1", floorNumber: "F1"};
    component.toggleSelection(floor1);
    spyOn(component, "showErrorMessage");
    component.createPassage();
    expect(component.showErrorMessage).toHaveBeenCalledWith("You must select 2 floors");
  });


  it("should handle error on createPassage call", (done) => {
    const floor1 = {buildingCode: "B1", floorNumber: "1"};
    const floor2 = {buildingCode: "B2", floorNumber: "2"};
    component.toggleSelection(floor1);
    component.toggleSelection(floor2);

    const error = ("Error occurred");
    spyOn(passageService, "createPassage").and.returnValue(Promise.reject(error));
    spyOn(component, "showErrorMessage");
    component.createPassage();
    setTimeout(() => {
      expect(component.showErrorMessage).toHaveBeenCalledWith(error);
      done();
    }, 0);
  });

  it("should correctly check if a floor is selected", () => {
    const floor = {
      domain_id: 1,
      buildingCode: 'B1',
      floorNumber: 1,
      length: 10,
      width: 10,
      description: 'Floor 1',
      passages: []
    } as Floor;
    component.selectedFloors.push(floor);
    expect(component.isCardSelected(floor)).toBeTrue();
  });

  it("should correctly check if submit is disabled", () => {
    const floor1 = {
      domain_id: 1,
      buildingCode: 'B1',
      floorNumber: 1,
      length: 10,
      width: 10,
      description: 'Floor 1',
      passages: []
    } as Floor;
    const floor2 = {
      domain_id: 2,
      buildingCode: 'B2',
      floorNumber: 2,
      length: 10,
      width: 10,
      description: 'Floor 2',
      passages: []
    } as Floor;
    component.selectedFloors.push(floor1, floor2);
    expect(component.isSubmitDisabled()).toBeFalse();
  });

  it("should show error message and hide it after timeout", fakeAsync(() => {
    const message = "Error occurred";
    component.showErrorMessage(message);
    expect(component.errorText).toEqual(message);
    expect(component.showError).toBeTrue();
    tick(2000);
    expect(component.showError).toBeFalse();
  }));


  it("should hide error message", () => {
    component.showError = true;
    component.hideError();
    expect(component.showError).toBeFalse();
  });
});
