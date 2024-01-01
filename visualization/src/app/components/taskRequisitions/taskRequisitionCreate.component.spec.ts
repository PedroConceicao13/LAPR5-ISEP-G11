import {TaskRequisitionCreateComponent} from "./taskRequisitionCreate.component";
import {TaskRequisitionService} from "../../service/taskRequisition-service.service";
import {UserService} from "../../service/user-service.service";
import {ActivatedRoute, Router} from "@angular/router";
import {TestBed} from "@angular/core/testing";

describe('TaskRequisitionCreateComponent', () => {
  let component: TaskRequisitionCreateComponent;
  let taskRequisitionService: TaskRequisitionService;
  let userService: UserService;
  let router: Router;
  let route: ActivatedRoute;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      providers: [
        { provide: TaskRequisitionService, useValue: { createPickUpDeliveryTaskRequisition: () => Promise.resolve(), createSurveillanceTaskRequisition: () => Promise.resolve() } },
        { provide: UserService, useValue: { profile: () => Promise.resolve({ email: 'test@test.com' }) } },
        { provide: Router, useValue: { navigate: () => {} } },
        { provide: ActivatedRoute, useValue: { snapshot: { paramMap: { get: () => '1' } } } }
      ]
    })
      .compileComponents();

    taskRequisitionService = TestBed.inject(TaskRequisitionService);
    userService = TestBed.inject(UserService);
    router = TestBed.inject(Router);
    route = TestBed.inject(ActivatedRoute);
    component = new TaskRequisitionCreateComponent(taskRequisitionService, userService, router, route);
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

    it('should call userService.profile on createTaskRequisition', (done) => {
        const profileSpy = spyOn(userService, 'profile').and.returnValue(Promise.resolve({ email: 'test@test.com' }));
        component.taskType = 'PickUpDelivery';
        component.createTaskRequisition();
        setTimeout(() => {
            expect(profileSpy).toHaveBeenCalled();
            done();
        }, 0);
    });


    it('should call taskRequisitionService.createPickUpDeliveryTaskRequisition on createTaskRequisition for PickUpDelivery task type', (done) => {
        const senderNameInput = document.createElement('input');
        senderNameInput.id = 'senderName';
        senderNameInput.value = 'Test Sender';
        document.body.appendChild(senderNameInput);

        const receiverNameInput = document.createElement('input');
        receiverNameInput.id = 'receiverName';
        receiverNameInput.value = 'Test Receiver';
        document.body.appendChild(receiverNameInput);

        const senderContactInput = document.createElement('input');
        senderContactInput.id = 'senderContact';
        senderContactInput.value = '1234567890';
        document.body.appendChild(senderContactInput);

        const receiverContactInput = document.createElement('input');
        receiverContactInput.id = 'receiverContact';
        receiverContactInput.value = '0987654321';
        document.body.appendChild(receiverContactInput);

        const confirmationCodeInput = document.createElement('input');
        confirmationCodeInput.id = 'confirmationCode';
        confirmationCodeInput.value = 'CONF1234';
        document.body.appendChild(confirmationCodeInput);

        const descriptionInput = document.createElement('input');
        descriptionInput.id = 'description';
        descriptionInput.value = 'Test description';
        document.body.appendChild(descriptionInput);

        const createPickUpDeliveryTaskRequisitionSpy = spyOn(taskRequisitionService, 'createPickUpDeliveryTaskRequisition').and.returnValue(Promise.resolve());
        component.taskType = 'PickUpDelivery';
        component.createTaskRequisition();
        setTimeout(() => {
            expect(createPickUpDeliveryTaskRequisitionSpy).toHaveBeenCalled();
            document.body.removeChild(senderNameInput);
            document.body.removeChild(receiverNameInput);
            document.body.removeChild(senderContactInput);
            document.body.removeChild(receiverContactInput);
            document.body.removeChild(confirmationCodeInput);
            document.body.removeChild(descriptionInput);
            done();
        }, 0);
    });


    it('should call taskRequisitionService.createSurveillanceTaskRequisition on createTaskRequisition for Surveillance task type', (done) => {
        const phoneNumberInput = document.createElement('input');
        phoneNumberInput.id = 'phoneNumber';
        phoneNumberInput.value = '1234567890';
        document.body.appendChild(phoneNumberInput);

        const descriptionInput = document.createElement('input');
        descriptionInput.id = 'description';
        descriptionInput.value = 'Test description';
        document.body.appendChild(descriptionInput);

        const createSurveillanceTaskRequisitionSpy = spyOn(taskRequisitionService, 'createSurveillanceTaskRequisition').and.returnValue(Promise.resolve());
        component.taskType = 'Surveillance';
        component.createTaskRequisition();
        setTimeout(() => {
            expect(createSurveillanceTaskRequisitionSpy).toHaveBeenCalled();
            done();
        }, 0);
    });


    it('should show error message on createTaskRequisition error for PickUpDelivery task type', (done) => {
        const senderNameInput = document.createElement('input');
        senderNameInput.id = 'senderName';
        senderNameInput.value = 'Test Sender';
        document.body.appendChild(senderNameInput);

        const receiverNameInput = document.createElement('input');
        receiverNameInput.id = 'receiverName';
        receiverNameInput.value = 'Test Receiver';
        document.body.appendChild(receiverNameInput);

        const senderContactInput = document.createElement('input');
        senderContactInput.id = 'senderContact';
        senderContactInput.value = '1234567890';
        document.body.appendChild(senderContactInput);

        const receiverContactInput = document.createElement('input');
        receiverContactInput.id = 'receiverContact';
        receiverContactInput.value = '0987654321';
        document.body.appendChild(receiverContactInput);

        const confirmationCodeInput = document.createElement('input');
        confirmationCodeInput.id = 'confirmationCode';
        confirmationCodeInput.value = 'CONF1234';
        document.body.appendChild(confirmationCodeInput);

        const descriptionInput = document.createElement('input');
        descriptionInput.id = 'description';
        descriptionInput.value = 'Test description';
        document.body.appendChild(descriptionInput);

        const error = new Error("Error occurred");
        const createPickUpDeliveryTaskRequisitionSpy = spyOn(taskRequisitionService, 'createPickUpDeliveryTaskRequisition').and.returnValue(Promise.reject(error));
        const showErrorMessageSpy = spyOn(component, 'showErrorMessage');
        component.taskType = 'PickUpDelivery';
        component.createTaskRequisition();
        setTimeout(() => {
            expect(createPickUpDeliveryTaskRequisitionSpy).toHaveBeenCalled();
            expect(showErrorMessageSpy).toHaveBeenCalledWith(error.message);
            document.body.removeChild(senderNameInput);
            document.body.removeChild(receiverNameInput);
            document.body.removeChild(senderContactInput);
            document.body.removeChild(receiverContactInput);
            document.body.removeChild(confirmationCodeInput);
            document.body.removeChild(descriptionInput);
            done();
        });
    });


    it('should show error message on createTaskRequisition error for Surveillance task type', (done) => {
        const phoneNumberInput = document.createElement('input');
        phoneNumberInput.id = 'phoneNumber';
        phoneNumberInput.value = '1234567890';
        document.body.appendChild(phoneNumberInput);

        const descriptionInput = document.createElement('input');
        descriptionInput.id = 'description';
        descriptionInput.value = 'Test description';
        document.body.appendChild(descriptionInput);

        const error = new Error("Error occurred");
        const createSurveillanceTaskRequisitionSpy = spyOn(taskRequisitionService, 'createSurveillanceTaskRequisition').and.returnValue(Promise.reject(error));
        const showErrorMessageSpy = spyOn(component, 'showErrorMessage');
        component.taskType = 'Surveillance';
        component.createTaskRequisition();
        setTimeout(() => {
            expect(createSurveillanceTaskRequisitionSpy).toHaveBeenCalled();
            expect(showErrorMessageSpy).toHaveBeenCalledWith(error.message);
            document.body.removeChild(phoneNumberInput);
            document.body.removeChild(descriptionInput);
            done();
        }, 0);
    });





    it('should hide error message on hideError', () => {
    component.showError = true;
    component.hideError();
    expect(component.showError).toBeFalse();
  });
});
