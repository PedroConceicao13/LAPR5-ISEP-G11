import { TestBed } from "@angular/core/testing";
import { ChooseMinAndMaxFloorsComponent } from "./chooseMinAndMaxFloors.component";
import { Router } from "@angular/router";

describe('ChooseMinAndMaxFloorsComponent', () => {

    let component: ChooseMinAndMaxFloorsComponent;
    let router: Router;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            providers: [
                {
                    provide: Router,
                    useValue: {
                        navigate: jasmine.createSpy('navigate')
                    }
                }
            ]
        })
            .compileComponents();

        router = TestBed.inject(Router);
        component = new ChooseMinAndMaxFloorsComponent(router);
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });

    it('should show alert when minFloors or maxFloors are undefined', () => {
        spyOn(window, 'alert');
        component.submitForm();
        expect(window.alert).toHaveBeenCalledWith('Please enter valid values for Min Floors and Max Floors.');
    });

    it('should navigate to /listBuildingWithMinAndMax with minFloors and maxFloors when they are defined', () => {
        component.minFloors = 1;
        component.maxFloors = 10;
        component.submitForm();
        expect(router.navigate).toHaveBeenCalledWith(['/listBuildingWithMinAndMax', 1, 10]);
    });
});
