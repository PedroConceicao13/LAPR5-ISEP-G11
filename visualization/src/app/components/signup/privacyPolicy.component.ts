import { Component } from '@angular/core';
import {Router, RouterLink} from '@angular/router'; // Importe o Router

@Component({
    selector: 'app-privacy-policy',
    standalone: true,
    template: `
        <nav>
            <a [routerLink]="['/home']">
                <i class="fa fa-home" aria-hidden="true"></i> Home
            </a>
            <img src="../../../assets/isepinho.png" alt="ISEP" class="isep">
        </nav>
        <div id="privacy-policy" [hidden]="isPopupHidden">
            <div class="popup">
                <h2>Privacy Policy</h2>
                <div class="popup-content">
                    <h2><u>Introduction</u></h2>
                    <p>We respect the privacy of our users and are committed to protecting the personal data you share
                        with us. This privacy policy describes how we treat and use the personal data we collect, as
                        well as your rights, the data retention period, the legal basis for such processing, and the
                        person responsible for it.</p>

                    <h2><u>Responsible for treatment</u></h2>
                    <p>This privacy policy applies to the processing of personal data carried out by the Instituto
                        Superior de Engenharia do Porto (ISEP), with headquarters at Rua Dr. António Bernardino de
                        Almeida, 431, 4249-015 Porto, Portugal, which is the controller of your personal data, under the
                        terms of the General Data Protection Regulation (GDPR). You can contact ISEP through the
                        following means:</p>
                    <ul class="custom-list">
                        <li><strong>Phone:</strong> +351 22 83 40 500</li>
                        <li><strong>FAX:</strong> +351 22 83 21 159</li>
                        <li><strong>E-mail:</strong> info-sa@isep.ipp.pt</li>
                    </ul>

                    <h2><u>Data we collect</u></h2>
                    <p>We collect your personal data when you use our services, for example when you sign up for an
                        account with us. The types of personal data we collect include full name, digital identifier
                        (email), phone number, image capture, tax identification number (NIF), and user’s position.</p>

                    <h2><u>Categories of personal data</u></h2>
                    <ul class="custom-list">
                        <li>First and last name: identification</li>
                        <li>Digital identifier: authentication</li>
                        <li>Phone number: communication and identification</li>
                        <li>Image capture: identification, security, and monitoring</li>
                        <li>NIF: tax and identification</li>
                        <li>Role: identification</li>
                    </ul>
                    <h2><u>How we treat your data</u></h2>
                    <p><strong>Personal data collection:</strong> Refers to the phase when personal data is obtained for
                        the first time. This may include obtaining information directly from the data subjects or from
                        other sources, depending on the context and purpose of the processing.</p>
                    <p><strong>Storage:</strong> Involves retaining personal data after its collection. The data is kept
                        in secure and accessible systems for the specific purposes for which it was collected. Adequate
                        storage includes security measures to protect the data against unauthorized access or loss.</p>
                    <p><strong>Processing:</strong> Represents the manipulation of personal data in any way, such as
                        organization, structuring, alteration, retrieval, consultation, use, disclosure by transmission.
                        Processing can involve automated or manual operations, as needed to meet the specific purposes
                        of processing.</p>
                    <p><strong>Transmission:</strong> Refers to the transfer of personal data from one location to
                        another, whether within the same entity or to third parties. This may involve transmitting data
                        to other systems, organizations, or jurisdictions. Data transmission is generally subject to
                        strict security and compliance requirements to protect the privacy of data subjects.</p>

                    <h2><u>Legal basis</u></h2>
                    <p>The legal basis for the processing of personal data is:<br>
                        "The data subject has given consent to the processing of his or her personal data for one or
                        more specific purposes" (Art. 6, no. 1, al. a) of the GDPR);<br>The aforementioned basis is used
                        to justify the processing of personal data when the data subject agrees freely, specifically,
                        informedly and unambiguously with it. This means that the data subject must be informed about
                        the purpose, nature, scope and consequences of the processing, and must have the possibility to
                        withdraw his or her consent at any time.
                    </p>

                    <h2><u>Purposes of treatment</u></h2>
                    <p>The purposes of processing refer to the objectives or reasons for which personal data is
                        collected, processed, and used. In the context of data protection laws, such as the General Data
                        Protection Regulation (GDPR) in the European Union, the purposes of processing must be specific,
                        explicit, and legitimate. In the context of personal data use, some purposes are:</p>
                    <p><strong>Full name:</strong> The full name is necessary to uniquely identify each user in the
                        system. This is important to ensure that actions performed in the system can be attributed to
                        the correct user. In addition, the full name may be necessary for communication purposes, such
                        as correctly addressing emails or correspondences sent to the user. </p>
                    <p><strong>Digital identifier:</strong> The email address is used as a unique identifier for each
                        user. This is essential to maintain system security and ensure that only the authorized user has
                        access to their own data.</p>
                    <p><strong>Phone number:</strong> The phone number is used for direct communication purposes with
                        the user, such as phone calls or text messages. It can also be used as an alternative method of
                        identification or authentication (2FA - two-factor authentication), in cases where the email
                        address is not available or not secure enough. In addition, it is used to receive notifications
                        from the robot when it performs the surveillance task, also serving as an SOS contact when the
                        robot sends a message that something is happening.</p>
                    <p><strong>Image capture:</strong> Image capture can be used for various purposes: to visually
                        identify a user and for monitoring purposes, such as recording activities in a specific location
                        to ensure security or compliance.</p>
                    <p><strong>NIF:</strong> Collection of Tax Identification Number for tax and identification
                        purposes.</p>
                    <p><strong>Role:</strong> Collection of the user’s position to identify his or her role and
                        responsibilities.</p>

                    <h2><u>Your Rights</u></h2>
                    <p>In addition to the right to information, ISEP ensures that users can exercise their rights in
                        relation to the processing of their personal data:</p>
                    <p><strong>Access:</strong> Users have the right to access the personal data they provide to ISEP in
                        the context of the existing business relationship.</p>
                    <p><strong>Retification:</strong> Users have the right to request the rectification of inaccurate or
                        incomplete personal data.</p>
                    <p><strong>Opposition:</strong> Users have the right to object to data processing based on ISEP’s
                        legitimate interest in processing their data for direct marketing purposes, and not to be
                        subject to any automated decision, including profiling.</p>
                    <p><strong>Erasure:</strong> Users have the right to request the erasure of their personal data,
                        provided there are no valid grounds for its retention.</p>
                    <p><strong>Portability:</strong> Users have the right to request the provision of the personal data
                        they have provided, in a structured, commonly used, and machine-readable format, so that they
                        can be transmitted to another data controller.</p>
                    <p><strong>Limitation:</strong> Users have the right to request a limitation of data processing
                        when:</p>
                    <ul class="custom-list">
                        <li>They contest the accuracy of the personal data and during a period that allows ISEP to
                            verify its accuracy;
                        </li>
                        <li>The processing is unlawful and they oppose the erasure of the data;</li>
                        <li>They oppose the processing during the period in which ISEP is evaluating the request;</li>
                        <li>ISEP does not need to retain the data, but they are required by the users for the exercise
                            or defense in a legal process.
                        </li>
                    </ul>

                    <h2><u>Data Retention</u></h2>
                    <p>Your personal data will be kept only for the time necessary to fulfill the purposes for which
                        they were collected, that is, until you cease to have a functional link with ISEP, unless there
                        is a legal or contractual obligation that requires their maintenance for a longer period.</p>
                </div>
                <button data-cy=close-button (click)="closePopup()">Close</button>
            </div>
        </div>
    `,
    imports: [
        RouterLink
    ],
    styleUrls: ['./privacyPolicy.component.css']
})
export class PrivacyPolicyComponent {
    isPopupHidden = false;
    router: Router;

    constructor( router: Router) {
        this.router = router;
    }

    closePopup() {
        this.isPopupHidden = true;
        this.router.navigate(['/signup']);
    }
}
