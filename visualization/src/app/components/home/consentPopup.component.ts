import { Component, Output, EventEmitter } from '@angular/core';
import {RouterLink} from "@angular/router";

@Component({
    selector: 'app-consent-popup',
    standalone: true,
    imports: [RouterLink],
    template: `
        <div id="consent-popup">
            <div class="popup">
                <h2>Data Consent</h2>
                <div class="popup-content">
                    <h2><u>Personal Data</u></h2>
                    <p>The personal data to be used to register will be:</p>
                    <ul class="custom-list">
                        <li>Full Name</li>
                        <li>Digital identifier (e-mail)</li>
                        <li>Phone number</li>
                        <li>Image capture</li>
                        <li>NIF</li>
                        <li>Person's position</li>
                    </ul>
                    <h2><u>Purposes to which you want to link</u></h2>
                    <div>
                        <div>
                            <input type="checkbox" id="purpose1" (change)="onPurposeChange($event)"/>
                            <label for="purpose1">I agree to the collection of my full name for unique identification and communication.</label>
                        </div>
                        <div>
                            <input type="checkbox" id="purpose2" (change)="onPurposeChange($event)"/>
                            <label for="purpose2"> I agree to the use of my email address as a unique identifier for authentication.</label>
                        </div>
                        <div>
                            <input type="checkbox" id="purpose2" (change)="onPurposeChange($event)"/>
                            <label for="purpose2">  I agree to the use of my phone number for direct communication, alternative authentication, and robot notifications.</label>
                        </div>
                        <div>
                            <input type="checkbox" id="purpose2" (change)="onPurposeChange($event)"/>
                            <label for="purpose2"> I agree to image captures for visual identification, security, and monitoring.</label>
                        </div>
                        <div>
                            <input type="checkbox" id="purpose2" (change)="onPurposeChange($event)"/>
                            <label for="purpose2"> I agree to the collection of my Tax Identification Number for tax and identification purposes.</label>
                        </div>
                        <div>
                            <input type="checkbox" id="purpose2" (change)="onPurposeChange($event)"/>
                            <label for="purpose2"> I agree to the collection of my position to identify my role and responsibilities.</label>
                        </div>
                    </div>
                <div>
                    <p>For more information, please see our <a [routerLink]="['/privacyPolicy']">Privacy Policy</a>.
                    </p>
                </div>
            </div>
                <div>
                    <input type="checkbox" id="consent" (change)="onConsentChange($event)"/>
                    <label for="consent">I accept the collection and processing of my personal data</label>
                </div>
                <button (click)="closePopup()">Close</button>
            </div>
        </div>

    `,
    styleUrls: ['./consentPopup.component.css']
})

export class ConsentPopupComponent {

    @Output() consentGiven = new EventEmitter<boolean>();

    purpose1Accepted = false; // Variável para armazenar o estado da checkbox "purpose1"
    purpose2Accepted = false; // Variável para armazenar o estado da checkbox "purpose2"

    onPurposeChange(event: any) {
        this.purpose1Accepted = event.target.checked; // Atualiza a variável quando a checkbox é alterada
    }

    onConsentChange(event: any) {
        this.consentGiven.emit(event.target.checked);
    }

    closePopup() {
        this.consentGiven.emit(false);
    }
}

