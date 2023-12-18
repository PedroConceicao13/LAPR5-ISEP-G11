import { ConsentPopupComponent } from './consentPopup.component';

describe('ConsentPopupComponent', () => {
    let component: ConsentPopupComponent;

    beforeEach(() => {
        component = new ConsentPopupComponent();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });

    it('should emit consentGiven event when signup is called and consent is given', () => {
        let consentGiven = false;
        component.consentGiven.subscribe((value) => consentGiven = value);
        component.consentGivenValue = true;
        component.signup();
        expect(consentGiven).toBeTrue();
    });

    it('should show error message when signup is called and consent is not given', () => {
        component.consentGivenValue = false;
        component.signup();
        expect(component.showError).toBeTrue();
        expect(component.errorText).toEqual('You must accept the consent to proceed to sign up.');
    });

    it('should hide error message after 2 seconds when showErrorMessage is called', (done) => {
        component.showErrorMessage('Test Error');
        expect(component.showError).toBeTrue();
        setTimeout(() => {
            expect(component.showError).toBeFalse();
            done();
        }, 2000);
    });

    it('should update consentGivenValue when onConsentChange is called', () => {
        const event = { target: { checked: true } };
        component.onConsentChange(event);
        expect(component.consentGivenValue).toBeTrue();
    });
});
