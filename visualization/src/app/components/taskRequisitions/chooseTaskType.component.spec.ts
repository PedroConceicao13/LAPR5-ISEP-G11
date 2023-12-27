import {ComponentFixture, TestBed} from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';
import {ChooseTaskTypeComponent} from "./ChooseTaskType.component";
import {Router} from "@angular/router";

describe('ChooseTaskTypeComponent', () => {
  let component: ChooseTaskTypeComponent;
  let router: Router;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RouterTestingModule, ChooseTaskTypeComponent],
      declarations: []
    })
      .compileComponents();

    router = TestBed.inject(Router);
    component = new ChooseTaskTypeComponent(router);

  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should select task type', () => {
    const taskType = 'Surveillance';
    component.selectTaskType(taskType);
    expect(component.selectedTaskType).toBe(taskType);
  });

  it('should select task type', () => {
    const taskType = 'Surveillance';
    component.selectTaskType(taskType);
    expect(component.selectedTaskType).toBe(taskType);
  });

  it('should check if card is selected', () => {
    const taskType = 'Surveillance';
    component.selectTaskType(taskType);
    expect(component.isCardSelected(taskType)).toBeTrue();
  });

  it('should check if submit is disabled', () => {
    expect(component.isSubmitDisabled()).toBeTrue();
    const taskType = 'Surveillance';
    component.selectTaskType(taskType);
    expect(component.isSubmitDisabled()).toBeFalse();
  });

  it('should navigate to correct route on select', () => {
    const router = TestBed.inject(Router);
    const spy = spyOn(router, 'navigate');
    const taskType = 'Surveillance';
    component.select(taskType);
    expect(spy).toHaveBeenCalledWith(['/listBuildingsForRequisition/' + taskType]);
  });

  it('should navigate to correct route on select for PickUpDelivery', () => {
    const router = TestBed.inject(Router);
    const spy = spyOn(router, 'navigate');
    const taskType = 'PickUpDelivery';
    component.select(taskType);
    expect(spy).toHaveBeenCalledWith(['/selectTwoRoomsForRequisitions/' + taskType]);
  });

});
