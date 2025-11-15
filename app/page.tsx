import React from 'react';

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-lg p-8">
        <h1 className="text-4xl font-bold text-gray-900 text-center mb-8">
          Privacy Policy
        </h1>
        
        <p className="text-lg mb-6">
          <strong>Effective Date:</strong> November 15, 2025
        </p>
        
        <div className="bg-amber-50 border-l-4 border-amber-500 p-4 rounded mb-8">
          <p className="text-gray-800">
            <strong>Important Note:</strong> This BMI Calculator app is designed to operate entirely on your device. 
            We do not collect, store, or transmit any personal data to external servers.
          </p>
        </div>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4 border-b-2 border-gray-200 pb-2">
            1. Information We Collect
          </h2>
          <p className="text-gray-700 mb-4">
            Our BMI Calculator app is designed with privacy as a top priority. Here's what we collect:
          </p>
          <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
            <li>
              <strong>No Personal Information:</strong> We do not collect any personally identifiable 
              information (PII) such as name, email, phone number, or location.
            </li>
            <li>
              <strong>No Health Data Storage:</strong> Your height, weight, and BMI calculations are 
              processed locally on your device and are not stored or transmitted.
            </li>
            <li>
              <strong>No Analytics:</strong> We do not use analytics services to track your usage 
              patterns or behavior.
            </li>
            <li>
              <strong>No Third-Party Data Sharing:</strong> We do not share any data with third parties 
              because we don't collect any data to share.
            </li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4 border-b-2 border-gray-200 pb-2">
            2. How Your Data is Processed
          </h2>
          <p className="text-gray-700 mb-4">
            The BMI Calculator works entirely offline:
          </p>
          <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
            <li>All calculations happen locally on your device</li>
            <li>No internet connection is required for basic functionality</li>
            <li>No data is sent to any external servers</li>
            <li>Your input values (height and weight) exist only temporarily during the calculation process</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4 border-b-2 border-gray-200 pb-2">
            3. Data Storage and Retention
          </h2>
          <p className="text-gray-700 mb-4">
            <strong>We do not store any data.</strong> The app operates on a "calculate and display" model:
          </p>
          <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
            <li>Input values are used only for immediate calculation</li>
            <li>Results are displayed and not saved permanently</li>
            <li>No history of calculations is maintained</li>
            <li>When you close the app, all temporary data is cleared</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4 border-b-2 border-gray-200 pb-2">
            4. App Permissions
          </h2>
          <p className="text-gray-700 mb-4">
            The BMI Calculator app requires minimal permissions:
          </p>
          <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
            <li>
              <strong>Network Access:</strong> Only used if you choose to share results (optional feature)
            </li>
            <li>
              <strong>Storage:</strong> Minimal access for app installation and basic operation
            </li>
            <li>
              <strong>No Location Services:</strong> The app does not access your location
            </li>
            <li>
              <strong>No Contacts Access:</strong> The app does not access your contacts
            </li>
            <li>
              <strong>No Camera/Microphone:</strong> The app does not access camera or microphone
            </li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4 border-b-2 border-gray-200 pb-2">
            5. Children's Privacy
          </h2>
          <p className="text-gray-700">
            Our BMI Calculator app does not collect any personal information from users of any age, 
            including children under 13. Since no data is collected, the app is compliant with 
            children's privacy protection regulations by design.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4 border-b-2 border-gray-200 pb-2">
            6. Changes to This Privacy Policy
          </h2>
          <p className="text-gray-700">
            We may update this privacy policy from time to time. Any changes will be reflected in the 
            "Effective Date" at the top of this policy. We encourage you to review this policy periodically.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4 border-b-2 border-gray-200 pb-2">
            7. Contact Information
          </h2>
          <p className="text-gray-700 mb-4">
            If you have questions about this privacy policy or our privacy practices, please contact us:
          </p>
          <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
            <li>Through the app's feedback mechanism (if available)</li>
            <li>Via the app store listing contact information</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4 border-b-2 border-gray-200 pb-2">
            8. Health Information Disclaimer
          </h2>
          <p className="text-gray-700">
            <strong>Important:</strong> This BMI Calculator app is for informational purposes only and 
            is not a substitute for professional medical advice, diagnosis, or treatment. Always seek 
            the advice of your physician or other qualified health provider with any questions you may 
            have regarding a medical condition.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4 border-b-2 border-gray-200 pb-2">
            9. Data Security
          </h2>
          <p className="text-gray-700">
            Since we do not collect or store any user data, there is no risk of data breaches or 
            unauthorized access to personal information through our app. Your privacy is protected 
            by our "no data collection" approach.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4 border-b-2 border-gray-200 pb-2">
            10. International Users
          </h2>
          <p className="text-gray-700">
            This privacy policy applies to all users of the BMI Calculator app, regardless of their 
            location. Since we do not collect or transfer any personal data, international data 
            transfer regulations do not apply to our app.
          </p>
        </section>

        <p className="text-center text-gray-500 italic mt-12">
          Last updated: November 15, 2025
        </p>
      </div>
    </div>
  );
}
