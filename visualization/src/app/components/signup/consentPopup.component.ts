import { Component, Output, EventEmitter } from '@angular/core';
import {RouterLink} from "@angular/router";
import {NgClass} from "@angular/common";

@Component({
    selector: 'app-consent-popup',
    standalone: true,
    imports: [RouterLink, NgClass],
    template: `
        <div id="consent-popup">
            <div class="popup">
                <h2>Data consent</h2>
                <div class="popup-content">
                    <h2><u>Personal Data</u></h2>
                    <p>The personal data to be used to register will be:</p>
                    <ul class="custom-list">
                        <li>First name and last name</li>
                        <li>Digital identifier (e-mail)</li>
                        <li>Phone number</li>
                        <li>Image capture</li>
                        <li>NIF</li>
                        <li>Role</li>
                    </ul>
                    <h2><u>Purposes to which you will be linked</u></h2>
                    <ul class="custom-list">
                        <li>The collection of your name for unique identification and communication.</li>
                        <li>The use of your email address as a unique identifier for authentication.</li>
                        <li>The use of your phone number for direct communication, alternative authentication, and robot notifications.</li>
                        <li>The collection of image captures for visual identification, security, and monitoring.</li>
                        <li>The collection of your Tax Identification Number for tax and identification purposes.</li>
                        <li>The collection of your position to identify your role and responsibilities.</li>
                    </ul>
                <div>
                    <p>For more information, please see our <a [routerLink]="['/privacyPolicy']">Privacy Policy</a>.
                    </p>
                </div>
            </div>
                <div>
                    <input type="checkbox" id="consent" (change)="onConsentChange($event)"/>
                    <label for="consent">I accept the collection and processing of my personal data</label>
                </div>
                <div class="error-box" [ngClass]="{'show': showError}">
                    <p>{{ errorText }}</p>
                </div>
                <div class="success-box" [ngClass]="{'show': showSuccess}">
                </div>
                <button data-cy="create-button" class="dynamic-button" (click)="signup()">Sign up</button>
            </div>
        </div>

    `,
    styleUrls: ['./consentPopup.component.css']
})

export class ConsentPopupComponent {

    @Output() consentGiven = new EventEmitter<boolean>();
    consentGivenValue = false;
    // Error box variables
    showError: boolean = false;
    errorText: string = "Error: Something went wrong!";
    // Success box variables
    showSuccess: boolean = false;

    onConsentChange(event: any) {
        this.consentGivenValue = event.target.checked;
    }

    signup() {
        if (!this.consentGivenValue) {
            this.showErrorMessage('You must accept the consent to proceed to sign up.');
            return;
        }
        this.consentGiven.emit(true);
    }

    showErrorMessage(message: string) {
        this.errorText = message;
        this.showError = true;

        setTimeout(() => {
            this.hideError();
        }, 2000);
    }

    hideError() {
        this.showError = false;
    }
}

