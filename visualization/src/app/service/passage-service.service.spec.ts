import {PassageService} from "./passage-service.service";
import {TestBed} from "@angular/core/testing";
import PassageRoute from "../routes/passage-route";

describe('PassageService', () => {
  let service: PassageService;
  let passageRouteSpy: jasmine.SpyObj<PassageRoute>;

  beforeEach(() => {
    const spy = jasmine.createSpyObj('PassageRoute', ['listPassages', 'listPassagesFromBuilding', 'listFloorsOfBuildingWithPassages', 'createPassage', 'editPassage']);

    TestBed.configureTestingModule({
      providers: [PassageService, {provide: PassageRoute, useValue: spy}]
    });

    passageRouteSpy = TestBed.inject(PassageRoute) as jasmine.SpyObj<PassageRoute>;
    service = TestBed.inject(PassageService);
  });

  it('should create', () => {
    expect(service).toBeTruthy();
  });

  it('should call listPassages on PassageRoute when listPassages is called', () => {
    service.listPassages();
    expect(passageRouteSpy.listPassages).toHaveBeenCalled();
  });

  it('should call listPassagesFromBuilding on PassageRoute when listPassagesFromBuilding is called', () => {
    service.listPassagesFromBuilding('codeA', 'codeB');
    expect(passageRouteSpy.listPassagesFromBuilding).toHaveBeenCalledWith('codeA', 'codeB');
  });

  it('should call listFloorsOfBuildingWithPassages on PassageRoute when listFloorsOfBuildingWithPassages is called', () => {
    service.listFloorsOfBuildingWithPassages('code');
    expect(passageRouteSpy.listFloorsOfBuildingWithPassages).toHaveBeenCalledWith('code');
  });

  it('should call createPassage on PassageRoute when createPassage is called', () => {
    const expectedData = '{"floorAId":1,"floorBId":2}';
    service.createPassage({domain_id: 1}, {domain_id: 2});
    expect(passageRouteSpy.createPassage).toHaveBeenCalledWith(expectedData);
  });

  it('should call editPassage on PassageRoute when editPassage is called', () => {
    const expectedData = '{"floorAId":1,"floorBId":2}';
    service.editPassage('id', {domain_id: 1}, {domain_id: 2});
    expect(passageRouteSpy.editPassage).toHaveBeenCalledWith('id', expectedData);
  });
});
