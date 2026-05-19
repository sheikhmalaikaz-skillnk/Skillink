import React from 'react';
import { Link } from 'react-router-dom';

const Terms = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-gray-900">Terms of Service</h1>
        <p className="mt-2 text-gray-500">Last updated: January 2024</p>

        <div className="mt-12 prose prose-gray max-w-none">
          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">1. Acceptance of Terms</h2>
            <p className="text-gray-600">
              By accessing or using Skillink, you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our service.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">2. User Accounts</h2>
            <p className="text-gray-600 mb-4">
              To use certain features, you must create an account. You are responsible for:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-gray-600">
              <li>Providing accurate and complete information</li>
              <li>Maintaining the security of your account</li>
              <li>All activities that occur under your account</li>
              <li>Notifying us of unauthorized use</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">3. Acceptable Use</h2>
            <p className="text-gray-600 mb-4">You agree not to:</p>
            <ul className="list-disc pl-6 space-y-2 text-gray-600">
              <li>Violate any laws or regulations</li>
              <li>Infringe on others intellectual property rights</li>
              <li>Post false or misleading information</li>
              <li>Harass or intimidate other users</li>
              <li>Attempt to gain unauthorized access to our systems</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">4. Services and Transactions</h2>
            <p className="text-gray-600">
              Skillink facilitates connections between users but is not a party to any transactions between users. We are not responsible for the quality, safety, or legality of services offered by users.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">5. Payments and Refunds</h2>
            <p className="text-gray-600">
              Payment terms are agreed upon between users. Skillink may charge fees for use of our platform. Refund policies for services are determined by the service provider unless otherwise specified.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">6. Limitation of Liability</h2>
            <p className="text-gray-600">
              Skillink shall not be liable for any indirect, incidental, special, consequential, or punitive damages resulting from your use of the service.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">7. Changes to Terms</h2>
            <p className="text-gray-600">
              We may update these Terms from time to time. We will notify you of material changes by posting the new Terms on our website and updating the "Last updated" date.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">8. Contact</h2>
            <p className="text-gray-600">
              For questions about these Terms, please contact us at{' '}
              <a href="mailto:legal@skillink.com" className="text-indigo-600 hover:text-indigo-500">
                legal@skillink.com
              </a>
            </p>
          </section>
        </div>

        <div className="mt-12 text-center">
          <Link to="/" className="text-indigo-600 hover:text-indigo-500">
            &larr; Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Terms;