import { TestBed } from "@angular/core/testing";

import { PassageService } from "../../service/passage-service.service";
import { ActivatedRoute } from "@angular/router";
import { ListFloorsOfBuildingWithPassagesComponent } from "./listFloorsOfBuildingWithPassages.component";
import { Floor } from "../../model/floor";
import PassageRoute from "../../routes/passage-route";

describe("ListFloorsOfBuildingWithPassagesComponent", () => {
  let component: ListFloorsOfBuildingWithPassagesComponent;
  let passageService: PassageService;
  let route: ActivatedRoute;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      providers: [
        PassageService,
        PassageRoute,
        { provide: ActivatedRoute, useValue: { snapshot: { paramMap: { get: () => "buildingCode" } } } }
      ]
    })
      .compileComponents();

    passageService = TestBed.inject(PassageService);
    route = TestBed.inject(ActivatedRoute);
    component = new ListFloorsOfBuildingWithPassagesComponent(passageService, route);
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });

  it("should call listFloorsOfBuildingWithPassages on component creation", () => {
    spyOn(passageService, "listFloorsOfBuildingWithPassages").and.callThrough();
    component = new ListFloorsOfBuildingWithPassagesComponent(passageService, route);
    expect(passageService.listFloorsOfBuildingWithPassages).toHaveBeenCalled();
  });

  it("should set floorList on listFloorsOfBuildingWithPassages call", (done) => {
    const floors = [{ buildingCode: "B1", floorNumber: "F1" } as unknown as Floor];
    spyOn(passageService, "listFloorsOfBuildingWithPassages").and.returnValue(Promise.resolve(floors));
    component.listFloorsOfBuildingWithPassages("B1");
    setTimeout(() => {
      expect(component.floorList).toEqual(floors);
      done();
    }, 0);
  });

  it("should handle error on listFloorsOfBuildingWithPassages call", (done) => {
    spyOn(console, "error");
    const error = { message: "Error occurred" };
    spyOn(passageService, "listFloorsOfBuildingWithPassages").and.returnValue(Promise.reject(error));
    component.listFloorsOfBuildingWithPassages("B1");
    setTimeout(() => {
      expect(console.error).toHaveBeenCalledWith(error);
      done();
    }, 0);
  });

  it("should show information when no floors are returned", (done) => {
    spyOn(passageService, "listFloorsOfBuildingWithPassages").and.returnValue(Promise.resolve([]));
    component.listFloorsOfBuildingWithPassages("B1");
    setTimeout(() => {
      expect(component.showInformation).toEqual(true);
      done();
    }, 0);
  });
});
