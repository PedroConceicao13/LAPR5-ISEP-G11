import {fakeAsync, TestBed, tick} from "@angular/core/testing";
import {RoomCreateComponent} from "./roomCreate.component";
import {RoomService} from "../../service/room-service.service";
import {ActivatedRoute, Router} from "@angular/router";
import RoomRoute from "../../routes/room-route";

describe('RoomCreateComponent', () => {

  let component: RoomCreateComponent;
  let roomService: RoomService;
  let route: ActivatedRoute;
  let router: Router;

  const mockFloorId = 'F1';

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      providers: [
        RoomService,
        RoomRoute,
        {
          provide: ActivatedRoute,
          useValue: {
            snapshot: {
              paramMap: {
                get: () => mockFloorId // replace 'value' with the actual value you want to mock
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

    roomService = TestBed.inject(RoomService);
    route = TestBed.inject(ActivatedRoute);
    router = TestBed.inject(Router);
    component = new RoomCreateComponent(roomService, route, router);
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should call createRoom on button click', () => {
    const mockInputElements = {
      0: {value: '1'} as HTMLInputElement, // roomNumber
      1: {value: '10'} as HTMLInputElement, // length
      2: {value: '11'} as HTMLInputElement, // width
      length: 3
    };
    const mockSelectElements = {
      0: {value: 'Office'} as HTMLSelectElement, // roomCategory
      length: 1
    };
    const mockTextareaElements = {
      0: {value: 'Description'} as HTMLTextAreaElement, // description
      length: 1
    };

    const getElementsByTagNameSpy = spyOn(document, 'getElementsByTagName');
    getElementsByTagNameSpy.withArgs('input').and.returnValue(mockInputElements as any);
    getElementsByTagNameSpy.withArgs('select').and.returnValue(mockSelectElements as any);
    getElementsByTagNameSpy.withArgs('textarea').and.returnValue(mockTextareaElements as any);
    spyOn(roomService, "createRoom").and.callThrough();
    component.createRoom();
    expect(roomService.createRoom).toHaveBeenCalled();
  });

  it('should show success message on successful room creation', (done) => {
    const mockInputElements = {
      0: {value: '1'} as HTMLInputElement, // roomNumber
      1: {value: '10'} as HTMLInputElement, // length
      2: {value: '11'} as HTMLInputElement, // width
      length: 3
    };
    const mockSelectElements = {
      0: {value: 'Office'} as HTMLSelectElement, // roomCategory
      length: 1
    };
    const mockTextareaElements = {
      0: {value: 'Description'} as HTMLTextAreaElement, // description
      length: 1
    };

    const getElementsByTagNameSpy = spyOn(document, 'getElementsByTagName');
    getElementsByTagNameSpy.withArgs('input').and.returnValue(mockInputElements as any);
    getElementsByTagNameSpy.withArgs('select').and.returnValue(mockSelectElements as any);
    getElementsByTagNameSpy.withArgs('textarea').and.returnValue(mockTextareaElements as any);
    spyOn(roomService, "createRoom").and.returnValue(Promise.resolve());
    component.createRoom();
    setTimeout(() => {
      expect(roomService.createRoom).toHaveBeenCalledWith('1', mockFloorId, 'Office', 10, 11, 'Description');
      expect(component.showSuccess).toEqual(true);
      done();
    }, 0);
  });

  it('should show error message on unsuccessful room creation', (done) => {
    const mockInputElements = {
      0: {value: '1'} as HTMLInputElement, // roomNumber
      1: {value: ''} as HTMLInputElement, // length
      2: {value: '11'} as HTMLInputElement, // width
      length: 3
    };
    const mockSelectElements = {
      0: {value: 'Office'} as HTMLSelectElement, // roomCategory
      length: 1
    };
    const mockTextareaElements = {
      0: {value: 'Description'} as HTMLTextAreaElement, // description
      length: 1
    };

    const getElementsByTagNameSpy = spyOn(document, 'getElementsByTagName');
    getElementsByTagNameSpy.withArgs('input').and.returnValue(mockInputElements as any);
    getElementsByTagNameSpy.withArgs('select').and.returnValue(mockSelectElements as any);
    getElementsByTagNameSpy.withArgs('textarea').and.returnValue(mockTextareaElements as any);
    spyOn(roomService, "createRoom").and.returnValue(Promise.reject({message: 'Error occurred'}));
    component.createRoom();
    setTimeout(() => {
      expect(roomService.createRoom).toHaveBeenCalledWith('1', mockFloorId, 'Office', 0, 11, 'Description');
      expect(component.showSuccess).toEqual(false);
      expect(component.showError).toEqual(true);
      done();
    }, 0);
  });


  it('should show error message and hide it after timeout in RoomCreate', fakeAsync(() => {
    const message = 'Error occurred';
    component.showErrorMessage(message);
    expect(component.errorText).toEqual(message);
    expect(component.showError).toBeTrue();
    tick(3000);
    expect(component.showError).toBeFalse();
  }));

  it('should show error message when not all mandatory fields are filled', () => {
    const mockInputElements = {
      0: {value: ''} as HTMLInputElement, // roomNumber
      1: {value: '10'} as HTMLInputElement, // length
      2: {value: '11'} as HTMLInputElement, // width
      length: 3
    };
    const mockSelectElements = {
      0: {value: 'Office'} as HTMLSelectElement, // roomCategory
      length: 1
    };
    const mockTextareaElements = {
      0: {value: 'Description'} as HTMLTextAreaElement, // description
      length: 1
    };

    const getElementsByTagNameSpy = spyOn(document, 'getElementsByTagName');
    getElementsByTagNameSpy.withArgs('input').and.returnValue(mockInputElements as any);
    getElementsByTagNameSpy.withArgs('select').and.returnValue(mockSelectElements as any);
    getElementsByTagNameSpy.withArgs('textarea').and.returnValue(mockTextareaElements as any);
    spyOn(roomService, "createRoom").and.returnValue(Promise.resolve());
    component.createRoom();
    expect(component.showSuccess).toEqual(false);
    expect(component.showError).toEqual(true);
    expect(component.errorText).toEqual('Please fill in all mandatory fields');

  });
});
