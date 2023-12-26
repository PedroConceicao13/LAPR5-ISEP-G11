import { TestBed } from '@angular/core/testing';
import { PassageComponent } from './passage.component';
import { PassageService } from '../../service/passage-service.service';
import {Passage} from "../../model/passage";
import PassageRoute from "../../routes/passage-route";

describe('PassageComponent', () => {
  let component: PassageComponent;
  let passageService: PassageService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      providers: [
        PassageService,
        PassageRoute
      ]
    })
      .compileComponents();

    passageService = TestBed.inject(PassageService);
    component = new PassageComponent(passageService);
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should call listPassages on component creation', () => {
    spyOn(passageService, 'listPassages').and.callThrough();
    component = new PassageComponent(passageService);
    expect(passageService.listPassages).toHaveBeenCalled();
  });

  it('should set passageSelect on listPassages call', (done) => {
    const passages : Passage[] = [{
      passageId: 1,
      buildingCodeA: 'B1',
      floorNumberA: 1,
      buildingCodeB: 'B2',
      floorNumberB: 2
    }];
    spyOn(passageService, 'listPassages').and.returnValue(Promise.resolve(passages));
    component.listPassages();
    setTimeout(() => {
      expect(component.passageSelect).toEqual(passages);
      done();
    }, 0);
  });

  it('should handle error on listPassages call', (done) => {
    spyOn(console, 'log');
    const error = { message: 'Error occurred' };
    spyOn(passageService, 'listPassages').and.returnValue(Promise.reject(error));
    component.listPassages();
    setTimeout(() => {
      expect(console.log).toHaveBeenCalledWith(error);
      done();
    }, 0);
  });
});
