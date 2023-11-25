import {fakeAsync, TestBed, tick} from "@angular/core/testing";
import { BuildingEditComponent } from "./buildingEdit.component";
import { BuildingService } from "../service/building-service.service";
import { ActivatedRoute, Router } from "@angular/router";

describe('BuildingEditComponent', () => {

    let component: BuildingEditComponent;
    let buildingService: BuildingService;
    let route: ActivatedRoute;
    let router: Router;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            providers: [
                BuildingService,
                {
                    provide: ActivatedRoute,
                    useValue: {
                        snapshot: {
                            paramMap: {
                                get: (key: string) => 'B1' // replace 'B1' with the actual value you want to mock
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

        buildingService = TestBed.inject(BuildingService);
        route = TestBed.inject(ActivatedRoute);
        router = TestBed.inject(Router);
        component = new BuildingEditComponent(buildingService, route, router);
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });

    it('should call editBuilding on button click', () => {
        const mockInputElements = {
            0: { value: 'Building 1' } as HTMLInputElement, // name
            1: { value: '10' } as HTMLInputElement, // maxLength
            2: { value: '11' } as HTMLInputElement, // maxWidth
            length: 3
        };
        const mockTextareaElements = {
            0: { value: 'Description' } as HTMLTextAreaElement, // description
            length: 1
        };

        const getElementsByTagNameSpy = spyOn(document, 'getElementsByTagName');
        getElementsByTagNameSpy.withArgs('input').and.returnValue(mockInputElements as any);
        getElementsByTagNameSpy.withArgs('textarea').and.returnValue(mockTextareaElements as any);
        spyOn(buildingService, "editBuilding").and.callThrough();
        component.editBuilding();
        expect(buildingService.editBuilding).toHaveBeenCalled();
    });

    it('should show success message on successful building edit', (done) => {
        const mockInputElements = {
            0: { value: 'Building 1' } as HTMLInputElement, // name
            1: { value: '10' } as HTMLInputElement, // maxLength
            2: { value: '11' } as HTMLInputElement, // maxWidth
            length: 3
        };
        const mockTextareaElements = {
            0: { value: 'Description' } as HTMLTextAreaElement, // description
            length: 1
        };

        const getElementsByTagNameSpy = spyOn(document, 'getElementsByTagName');
        getElementsByTagNameSpy.withArgs('input').and.returnValue(mockInputElements as any);
        getElementsByTagNameSpy.withArgs('textarea').and.returnValue(mockTextareaElements as any);
        spyOn(buildingService, "editBuilding").and.returnValue(Promise.resolve());
        component.editBuilding();
        setTimeout(() => {
            expect(buildingService.editBuilding).toHaveBeenCalledWith('B1', 'Building 1', 10, 11, 'Description');
            expect(component.showSuccess).toEqual(true);
            done();
        }, 0);
    });

    it('should show error message on unsuccessful building edit', (done) => {
        const mockInputElements = {
            0: { value: 'Building 1' } as HTMLInputElement, // name
            1: { value: '' } as HTMLInputElement, // maxLength
            2: { value: '11' } as HTMLInputElement, // maxWidth
            length: 3
        };
        const mockTextareaElements = {
            0: { value: 'Description' } as HTMLTextAreaElement, // description
            length: 1
        };

        const getElementsByTagNameSpy = spyOn(document, 'getElementsByTagName');
        getElementsByTagNameSpy.withArgs('input').and.returnValue(mockInputElements as any);
        getElementsByTagNameSpy.withArgs('textarea').and.returnValue(mockTextareaElements as any);
        spyOn(buildingService, "editBuilding").and.returnValue(Promise.reject({ message: 'Error occurred' }));
        component.editBuilding();
        setTimeout(() => {
            expect(buildingService.editBuilding).toHaveBeenCalledWith('B1', 'Building 1', 0, 11, 'Description');
            expect(component.showSuccess).toEqual(false);
            expect(component.showError).toEqual(true);
            done();
        }, 0);
    });

    it('should show error message and hide it after timeout in BuildingEdit', fakeAsync(() => {
        const message = 'Error occurred';
        component.showErrorMessage(message);
        expect(component.errorText).toEqual(message);
        expect(component.showError).toBeTrue();
        tick(3000);
        expect(component.showError).toBeFalse();
    }));
});
