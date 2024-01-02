import {EvaluateRequestsComponent} from "./evaluate-requests.component";
import {UserService} from "../../service/user-service.service";
import {Router} from "@angular/router";
import {discardPeriodicTasks, fakeAsync, flush, TestBed, tick} from "@angular/core/testing";
import {RouterTestingModule} from "@angular/router/testing";

describe('EvaluateRequestsComponent', () => {
    let component: EvaluateRequestsComponent;
    let userService: UserService;
    let router: Router;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [RouterTestingModule, EvaluateRequestsComponent],
            providers: [
                {provide: UserService, useValue: {getSignupRequests: () => Promise.resolve([]), evaluateRequest: () => Promise.resolve({status: 'approved'})}},
                {
                    provide: Router, useValue: {
                        navigate: () => {
                        }
                    }
                }
            ],
            declarations: []
        })
            .compileComponents();

        userService = TestBed.inject(UserService);
        router = TestBed.inject(Router);
        component = new EvaluateRequestsComponent(userService, router);
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });

    it('should get signup requests', (done) => {
        const signupRequests = [{
            firstName: 'Test',
            lastName: 'User',
            email: 'test@test.com',
            phone: '1234567890',
            nif: '123456789',
            password: 'password',
            reason: 'Test',
            evaluation: 'Approved'
        }];
        spyOn(userService, 'getSignupRequests').and.returnValue(Promise.resolve(signupRequests));
        component.getSignupRequests();
        setTimeout(() => {
            expect(component.requests).toEqual(signupRequests);
            done();
        }, 0);
    });

    it('should handle error on getSignupRequests call', (done) => {
        const error = 'Error occurred';
        spyOn(userService, 'getSignupRequests').and.returnValue(Promise.reject(error));
        spyOn(component, 'showErrorMessage');
        component.getSignupRequests();
        setTimeout(() => {
            expect(component.showErrorMessage).toHaveBeenCalledWith('Connection with the server failed!');
            done();
        }, 0);
    });

    it('should evaluate request', (done) => {
        const email = 'test@test.com';
        const reason = 'Test';
        const evaluation = 'Approved';
        component.evaluating = email;

        let reasonElement = document.createElement('input');
        reasonElement.id = 'reason';
        document.body.appendChild(reasonElement);

        let evaluationElement = document.createElement('input');
        evaluationElement.id = 'evaluation';
        document.body.appendChild(evaluationElement);

        spyOnProperty(reasonElement, 'value').and.returnValue(reason);
        spyOnProperty(evaluationElement, 'value').and.returnValue(evaluation);

        spyOn(userService, 'evaluateRequest').and.returnValue(Promise.resolve({ status: 'approved' }));
        component.evaluate();

        setTimeout(() => {
            expect(component.showSuccess).toBeTrue();
            expect(component.successText).toEqual(`Request approved successfully!`);

            document.body.removeChild(reasonElement);
            document.body.removeChild(evaluationElement);

            done();
        }, 0);
    });

    it('should show error message and then hide it after 2 seconds', fakeAsync(() => {
        const message = 'Test error message';
        component.showErrorMessage(message);

        expect(component.errorText).toEqual(message);
        expect(component.showError).toBeTrue();

        tick(2000);

        expect(component.showError).toBeFalse();
    }));

    it('should show success message and then hide it after 2 seconds', fakeAsync(() => {
        const message = 'Test success message';
        component.showSuccessMessage(message);

        expect(component.successText).toEqual(message);
        expect(component.showSuccess).toBeTrue();

        tick(2000);

        expect(component.showSuccess).toBeFalse();
    }));
});
