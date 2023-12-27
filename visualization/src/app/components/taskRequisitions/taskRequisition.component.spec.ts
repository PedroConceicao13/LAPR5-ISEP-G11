import {ComponentFixture, TestBed} from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';

import { ActivatedRoute } from '@angular/router';
import {TaskRequisitionComponent} from "./taskRequisition.component";
import {TaskRequisitionService} from "../../service/taskRequisition-service.service";

describe('TaskRequisitionComponent', () => {
  let component: TaskRequisitionComponent;
  let taskRequisitionService: TaskRequisitionService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RouterTestingModule, TaskRequisitionComponent],
      providers: [
        { provide: TaskRequisitionService, useValue: { listTaskRequisitions: () => Promise.resolve([]) } },
        { provide: ActivatedRoute, useValue: { snapshot: { paramMap: { get: () => '1' } } } }
      ],
      declarations: []
    })
      .compileComponents();

    taskRequisitionService = TestBed.inject(TaskRequisitionService);
    component = new TaskRequisitionComponent(taskRequisitionService);
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should list task requisitions', (done) => {
    const taskRequisitionList = [{
      type: 'PickUpDelivery',
      confirmationCode: '123',
      status: 'pending',
      userID: 'user1'
    }, {
      type: 'Surveillance',
      roomPickUpID: 'R1',
      roomDeliveryID: 'R2',
      status: 'rejected',
      userID: 'user2'
    }];
    spyOn(taskRequisitionService, 'listTaskRequisitions').and.returnValue(Promise.resolve(taskRequisitionList));
    component.listTaskRequisitions();
    setTimeout(() => {
      expect(component.taskRequisitionList).toEqual(taskRequisitionList);
      done();
    }, 0);
  });

  it('should handle error on listTaskRequisitions call', (done) => {
    const error = { message: 'Error occurred' };
    spyOn(taskRequisitionService, 'listTaskRequisitions').and.returnValue(Promise.reject(error));
    spyOn(console, 'error');
    component.listTaskRequisitions();
    setTimeout(() => {
      expect(console.error).toHaveBeenCalledWith(error);
      done();
    }, 0);
  });


  it('should return correct title for PickUpDelivery task', () => {
    const taskRequisition = {
      type: 'PickUpDelivery',
      confirmationCode: '123'
    };
    const title = component.getTitle(taskRequisition);
    expect(title).toEqual('PickUpDelivery-123');
  });

  it('should return correct title for Surveillance task', () => {
    const taskRequisition = {
      type: 'Surveillance',
      roomPickUpID: 'R1',
      roomDeliveryID: 'R2'
    };
    const title = component.getTitle(taskRequisition);
    expect(title).toEqual('Surveillance-R1-R2');
  });

  it('should return "No Type" for task with no type', () => {
    const taskRequisition = {};
    const title = component.getTitle(taskRequisition);
    expect(title).toEqual('No Type');
  });

  it('should filter task requisitions based on search criteria', () => {
    component.taskRequisitionList = [{
      type: 'PickUpDelivery',
      confirmationCode: '123',
      status: 'pending',
      userID: 'user1'
    }, {
      type: 'Surveillance',
      roomPickUpID: 'R1',
      roomDeliveryID: 'R2',
      status: 'rejected',
      userID: 'user2'
    }];
    component.searchCriteria = 'pending';
    component.search();
    expect(component.searchResults).toEqual([component.taskRequisitionList[0]]);
  });
});
