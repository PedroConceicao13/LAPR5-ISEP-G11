import { RobotTypeSelectTasksComponent } from './robotTypeSelectTasks.component';

describe('RobotTypeSelectTasksComponent', () => {
  let component: RobotTypeSelectTasksComponent;

  beforeEach(() => {
    component = new RobotTypeSelectTasksComponent();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should toggle selection correctly', () => {
    const taskType = 'DELIVERY';
    component.toggleSelection(taskType);
    expect(component.selectedTaskTypes.includes(taskType)).toBeTrue();

    component.toggleSelection(taskType);
    expect(component.selectedTaskTypes.includes(taskType)).toBeFalse();
  });

  it('should check if card is selected correctly', () => {
    const taskType = 'SURVEILLANCE';
    component.selectedTaskTypes.push(taskType);
    expect(component.isCardSelected(taskType)).toBeTrue();
  });

  it('should check if submit is disabled correctly', () => {
    expect(component.isSubmitDisabled()).toBeTrue();

    component.selectedTaskTypes.push('SURVEILLANCE');
    expect(component.isSubmitDisabled()).toBeFalse();
  });
});
