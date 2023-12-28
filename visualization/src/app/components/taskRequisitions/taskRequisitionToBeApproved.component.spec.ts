
import {fakeAsync, TestBed, tick} from "@angular/core/testing";
import { Router } from "@angular/router";
import {TaskRequisitionToBeApprovedComponent} from "./taskRequisitionToBeApproved";
import {TaskRequisitionService} from "../../service/taskRequisition-service.service";

describe('TaskRequisitionToBeApprovedComponent', () => {
    let component: TaskRequisitionToBeApprovedComponent;
    let taskRequisitionService: TaskRequisitionService;
    let router: Router;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            providers: [TaskRequisitionService, Router]
        }).compileComponents();

        taskRequisitionService = TestBed.inject(TaskRequisitionService);
        router = TestBed.inject(Router);
        component = new TaskRequisitionToBeApprovedComponent(taskRequisitionService, router);
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });

    it('should call listTaskRequisitions on component creation', () => {
        spyOn(taskRequisitionService, 'listTaskRequisitions').and.callThrough();
        component = new TaskRequisitionToBeApprovedComponent(taskRequisitionService, router);
        expect(taskRequisitionService.listTaskRequisitions).toHaveBeenCalled();
    });

    it('should set taskRequisitionList on listTaskRequisitions call', (done) => {
        const taskRequisitions = [{
            id: 1,
            type: "PickUpDelivery",
            confirmationCode: "1234",
            status: "Pending"
        }];

        spyOn(taskRequisitionService, 'listTaskRequisitions').and.returnValue(Promise.resolve(taskRequisitions));
        component.listTaskRequisitions();
        setTimeout(() => {
            expect(component.taskRequisitionList).toEqual(taskRequisitions);
            done();
        }, 0);
    });

    it('should handle error on listTaskRequisitions call', (done) => {
        const error = { message: 'Error occurred' };
        spyOn(taskRequisitionService, "listTaskRequisitions").and.returnValue(Promise.reject(error));
        spyOn(console, 'error');
        component.listTaskRequisitions();
        setTimeout(() => {
            expect(console.error).toHaveBeenCalledWith(error);
            done();
        }, 0);
    });


    /*it('should approve task', (done) => {
        const taskRequisition = { id: '1' };
        spyOn(taskRequisitionService, 'approveTask').and.returnValue(Promise.resolve());
        spyOn(router, 'navigateByUrl');
        component.approveTask(taskRequisition);
        setTimeout(() => {
            expect(taskRequisitionService.approveTask).toHaveBeenCalledWith(taskRequisition.id.toString());
            expect(router.navigateByUrl).toHaveBeenCalled();
            done();
        }, 1500);
    });

    it('should decline task', fakeAsync(() => {
        const taskRequisition = { id: '1' };
        spyOn(taskRequisitionService, 'declineTask').and.returnValue(Promise.resolve());
        spyOn(router, 'navigateByUrl');
        component.declineTask(taskRequisition);
        tick(1500); // Simulate the passage of time until all pending asynchronous activities finish.
        expect(taskRequisitionService.declineTask).toHaveBeenCalledWith(taskRequisition.id.toString());
        expect(router.navigateByUrl).toHaveBeenCalled();
    }));*/


    it('should show error message', () => {
        const message = 'Error occurred';
        component.showErrorMessage(message);
        expect(component.errorText).toEqual(message);
        expect(component.showError).toBeTrue();
    });

    it('should hide error', () => {
        component.hideError();
        expect(component.showError).toBeFalse();
    });

    it('should get title for PickUpDelivery type', () => {
        const taskRequisition = { type: 'PickUpDelivery', confirmationCode: '1234' };
        const title = component.getTitle(taskRequisition);
        expect(title).toEqual('PickUpDelivery-1234');
    });

    it('should get title for Surveillance type', () => {
        const taskRequisition = { type: 'Surveillance', roomPickUpID: '1', roomDeliveryID: '2' };
        const title = component.getTitle(taskRequisition);
        expect(title).toEqual('Surveillance-1-2');
    });

    it('should get title for no type', () => {
        const taskRequisition = { type: 'NoType' };
        const title = component.getTitle(taskRequisition);
        expect(title).toEqual('No Type');
    });
})
