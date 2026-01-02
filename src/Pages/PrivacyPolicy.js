import React from "react";

export default function PrivacyPolicy() {
  return (
    <section className="bg-white py-16">
      <div className="max-w-4xl mx-auto px-6 text-gray-800">

        <h1 className="text-3xl text-center font-bold text-gray-900 mb-16">
          Privacy Policy
        </h1>

        <p className="text-sm text-gray-500 mb-8">
          Last Updated: November 18, 2025
        </p>

        <p className="mb-6 leading-relaxed">
          Herito Wellness("Company", "we", "us", "our") operates the Sabari Cars
          mobile application (the "Service"). This Privacy Policy explains how
          we collect, use, disclose, and otherwise handle your information when
          you use our Service.
        </p>

        <div className="space-y-8 leading-relaxed text-sm">

          <section>
            <h2 className="text-lg font-semibold text-gray-900 mb-2">
              1. Introduction
            </h2>
            <p>
              We are committed to protecting your privacy and ensuring you have
              a positive experience on our platform. Please read this Privacy
              Policy carefully to understand our practices regarding your
              personal data.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900 mb-2">
              2. Information We Collect
            </h2>

            <p className="font-medium mt-2">2.1 Information You Provide Directly</p>
            <ul className="list-disc list-inside mt-2 space-y-1">
              <li>Personal Identification Information</li>
              <li>Account Information</li>
              <li>Vehicle Information</li>
              <li>Communication Information</li>
              <li>Payment Information</li>
              <li>Location Information</li>
            </ul>

            <p className="font-medium mt-4">
              2.2 Information Collected Automatically
            </p>
            <ul className="list-disc list-inside mt-2 space-y-1">
              <li>Usage Data</li>
              <li>Device Information</li>
              <li>Analytics Data</li>
              <li>Cookies and Tracking Technologies</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900 mb-2">
              3. How We Collect Your Information
            </h2>
            <p>
              We collect information through direct provision, automatic
              collection, third-party services, cookies, and public sources.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900 mb-2">
              4. How We Use Your Information
            </h2>
            <p>
              Information is used for account management, service delivery,
              communication, personalization, analytics, security, and legal
              compliance.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900 mb-2">
              5. Sharing and Disclosure
            </h2>
            <p>
              We may share data with service providers, authentication partners,
              law enforcement, and during business transfers. We never share
              passwords or sensitive credentials.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900 mb-2">
              6. Data Security
            </h2>
            <p>
              We implement appropriate security measures, but no system is
              completely secure. If you suspect a breach, contact
              <span className="text-purple-600 font-medium">
                {" "}heritowellness.com
              </span>.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900 mb-2">
              7. Third-Party Services
            </h2>
            <p>
              Our Service integrates with third parties such as Firebase,
              Google Sign-In, and payment processors.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900 mb-2">
              8. Data Retention
            </h2>
            <p>
              We retain data for operational and legal purposes as required.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900 mb-2">
              9. Your Privacy Rights
            </h2>
            <p>
              You may request access, correction, or deletion of your data by
              emailing
              <span className="text-purple-600 font-medium">
                {" "}heritowellness.com
              </span>.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900 mb-2">
              10. Children’s Privacy
            </h2>
            <p>
              This Service is not intended for children under 13. Accounts found
              to violate this will be removed.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900 mb-2">
              17. Changes to This Policy
            </h2>
            <p>
              We may update this Privacy Policy. Continued use constitutes
              acceptance of changes.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900 mb-2">
              18. Contact Us
            </h2>
            <p>
              Email: <span className="font-medium">privacy@heritowellness.com</span><br />
              Website: <span className="font-medium">www.heritowellness.com</span>
            </p>
          </section>

          <p className="pt-6 text-xs text-gray-500">
            Effective Date: November 18, 2025 — Version 1.0
          </p>

        </div>
      </div>
    </section>
  );
}
