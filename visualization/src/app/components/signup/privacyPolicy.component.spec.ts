import { PrivacyPolicyComponent } from './privacyPolicy.component';
import { Router } from '@angular/router';

describe('PrivacyPolicyComponent', () => {
  let component: PrivacyPolicyComponent;
  let router: Router;

  beforeEach(() => {
    router = jasmine.createSpyObj('Router', ['navigate']);
    component = new PrivacyPolicyComponent(router);
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should hide popup and navigate to /signup when closePopup is called', () => {
    component.closePopup();
    expect(component.isPopupHidden).toBeTrue();
    expect(router.navigate).toHaveBeenCalledWith(['/signup']);
  });
});



