import {fakeAsync, TestBed, tick} from "@angular/core/testing";
import { BuildingCreateComponent } from "./buildingCreate.component";
import { BuildingService } from "../../service/building-service.service";
import { Router } from "@angular/router";

describe('BuildingCreateComponent', () => {

    let component: BuildingCreateComponent;
    let buildingService: BuildingService;
    let router: Router;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            providers: [
                BuildingService,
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
        router = TestBed.inject(Router);
        component = new BuildingCreateComponent(buildingService, router);
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });

    it('should call createBuilding on button click', () => {
        const mockInputElements = {
            0: { value: 'B1' } as HTMLInputElement, // buildingCode
            1: { value: 'Building 1' } as HTMLInputElement, // name
            2: { value: '10' } as HTMLInputElement, // maxLength
            3: { value: '11' } as HTMLInputElement, // maxWidth
            length: 4
        };
        const mockTextareaElements = {
            0: { value: 'Description' } as HTMLTextAreaElement, // description
            length: 1
        };

        const getElementsByTagNameSpy = spyOn(document, 'getElementsByTagName');
        getElementsByTagNameSpy.withArgs('input').and.returnValue(mockInputElements as any);
        getElementsByTagNameSpy.withArgs('textarea').and.returnValue(mockTextareaElements as any);
        spyOn(buildingService, "createBuilding").and.callThrough();
        component.createBuilding();
        expect(buildingService.createBuilding).toHaveBeenCalled();
    });

    it('should show success message on successful building creation', (done) => {
        const mockInputElements = {
            0: { value: 'B1' } as HTMLInputElement, // buildingCode
            1: { value: 'Building 1' } as HTMLInputElement, // name
            2: { value: '10' } as HTMLInputElement, // maxLength
            3: { value: '11' } as HTMLInputElement, // maxWidth
            length: 4
        };
        const mockTextareaElements = {
            0: { value: 'Description' } as HTMLTextAreaElement, // description
            length: 1
        };

        const getElementsByTagNameSpy = spyOn(document, 'getElementsByTagName');
        getElementsByTagNameSpy.withArgs('input').and.returnValue(mockInputElements as any);
        getElementsByTagNameSpy.withArgs('textarea').and.returnValue(mockTextareaElements as any);
        spyOn(buildingService, "createBuilding").and.returnValue(Promise.resolve());
        component.createBuilding();
        setTimeout(() => {
            expect(buildingService.createBuilding).toHaveBeenCalledWith('B1', 'Building 1', 10, 11, 'Description');
            expect(component.showSuccess).toEqual(true);
            done();
        }, 0);
    });

    it('should show error message on unsuccessful building creation', (done) => {
        const mockInputElements = {
            0: { value: 'B1' } as HTMLInputElement, // buildingCode
            1: { value: '' } as HTMLInputElement, // name
            2: { value: '10' } as HTMLInputElement, // maxLength
            3: { value: '11' } as HTMLInputElement, // maxWidth
            length: 4
        };
        const mockTextareaElements = {
            0: { value: 'Description' } as HTMLTextAreaElement, // description
            length: 1
        };

        const getElementsByTagNameSpy = spyOn(document, 'getElementsByTagName');
        getElementsByTagNameSpy.withArgs('input').and.returnValue(mockInputElements as any);
        getElementsByTagNameSpy.withArgs('textarea').and.returnValue(mockTextareaElements as any);
        spyOn(buildingService, "createBuilding").and.returnValue(Promise.reject({ message: 'Error occurred' }));
        component.createBuilding();
        setTimeout(() => {
            expect(buildingService.createBuilding).toHaveBeenCalledWith('B1', '', 10, 11, 'Description');
            expect(component.showSuccess).toEqual(false);
            expect(component.showError).toEqual(true);
            done();
        }, 0);
    });


    it('should show error message when mandatory fields are not filled', () => {
        const mockInputElements = {
            0: { value: '' } as HTMLInputElement, // buildingCode
            1: { value: 'Building 1' } as HTMLInputElement, // name
            2: { value: '' } as HTMLInputElement, // maxLength
            3: { value: '11' } as HTMLInputElement, // maxWidth
            length: 4
        };
        const mockTextareaElements = {
            0: { value: 'Description' } as HTMLTextAreaElement, // description
            length: 1
        };

        const getElementsByTagNameSpy = spyOn(document, 'getElementsByTagName');
        getElementsByTagNameSpy.withArgs('input').and.returnValue(mockInputElements as any);
        getElementsByTagNameSpy.withArgs('textarea').and.returnValue(mockTextareaElements as any);
        spyOn(component, 'showErrorMessage');
        component.createBuilding();
        expect(component.showErrorMessage).toHaveBeenCalledWith('Please fill in all mandatory fields');
    });


    it('should show error message and hide it after timeout in BuildingCreate', fakeAsync(() => {
        const message = 'Error occurred';
        component.showErrorMessage(message);
        expect(component.errorText).toEqual(message);
        expect(component.showError).toBeTrue();
        tick(3000);
        expect(component.showError).toBeFalse();
    }));
});
