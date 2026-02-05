import React from "react";

const TermAndConditionsPage = () => {
    return (
        <div className="terms-and-conditions-wrapper container py-5">
            <h1 className="text-center fw-bold mb-4">Terms and Conditions</h1>
            <p>
                Welcome to our website! By accessing or using our services, you agree to be bound by the following
                terms and conditions. Please read them carefully.
            </p>
            <h2 className="mt-4">1. Acceptance of Terms</h2>
            <p>
                By using this website, you acknowledge that you have read, understood, and agree to be bound by these
                terms and conditions. If you do not agree, please do not use our website or services.
            </p>
            <h2 className="mt-4">2. Use of the Website</h2>
            <p>
                You agree to use this website only for lawful purposes and in a way that does not infringe the rights
                of, restrict, or inhibit anyone else's use of the website. Prohibited behavior includes harassing or
                causing distress or inconvenience to any other user, transmitting obscene or offensive content, or
                disrupting the normal flow of dialogue on the website.
            </p>
            <h2 className="mt-4">3. Intellectual Property</h2>
            <p>
                All content, trademarks, logos, and other intellectual property displayed on this website are the
                property of their respective owners. You may not reproduce, distribute, or create derivative works
                based on this content without explicit permission.
            </p>
            <h2 className="mt-4">4. Modifications to the Terms</h2>
            <p>
                We reserve the right to modify these terms and conditions at any time. Any changes will be effective
                immediately upon posting on this page. Your continued use of the website after changes are posted
                constitutes your acceptance of the modified terms.
            </p>
            <h2 className="mt-4">5. Limitation of Liability</h2>
            <p>
                We are not responsible for any direct, indirect, incidental, or consequential damages arising from the
                use of or inability to use our website or services.
            </p>
            <h2 className="mt-4">6. Contact Us</h2>
            <p>
                If you have any questions about these terms, please contact us at{" "}
                <a href="mailto:contact@thetechaxe.com" className="text-primary fw-bold">
                    contact@thetechaxe.com
                </a>.
            </p>
            <p className="mt-5">
                Thank you for using our services. We hope you have a great experience!
            </p>
        </div>
    );
};

export default TermAndConditionsPage;
