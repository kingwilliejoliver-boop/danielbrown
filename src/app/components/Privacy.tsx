import { Link } from "react-router";
import { ArrowLeft } from "lucide-react";

export function Privacy() {
  return (
    <div className="py-20 px-6">
      <div className="max-w-3xl mx-auto">
        <Link
          to="/"
          className="inline-flex items-center gap-2 mb-8 hover:opacity-60 transition-opacity"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </Link>

        <h1 className="text-4xl md:text-5xl mb-8">Privacy Policy</h1>
        <p className="text-sm opacity-60 mb-12">
          Last updated: February 20, 2026
        </p>

        <div className="space-y-8">
          <section>
            <h2 className="text-2xl mb-4">Introduction</h2>
            <p className="opacity-70 leading-relaxed">
              At Photography, we respect your privacy and are committed to
              protecting your personal information. This Privacy Policy explains
              how we collect, use, and safeguard your data when you use our
              services or visit our website.
            </p>
          </section>

          <section>
            <h2 className="text-2xl mb-4">Information We Collect</h2>
            <p className="opacity-70 leading-relaxed mb-4">
              We may collect the following types of information:
            </p>
            <ul className="list-disc list-inside space-y-2 opacity-70">
              <li>
                Personal identification information (name, email address, phone
                number)
              </li>
              <li>
                Information provided when booking photography services
              </li>
              <li>
                Photographs and images taken during photography sessions
              </li>
              <li>
                Website usage data and analytics
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl mb-4">How We Use Your Information</h2>
            <p className="opacity-70 leading-relaxed mb-4">
              We use your information to:
            </p>
            <ul className="list-disc list-inside space-y-2 opacity-70">
              <li>Provide and deliver our photography services</li>
              <li>Communicate with you about bookings and inquiries</li>
              <li>Process payments and manage contracts</li>
              <li>Improve our services and website experience</li>
              <li>Send promotional materials (with your consent)</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl mb-4">Data Protection</h2>
            <p className="opacity-70 leading-relaxed">
              We implement appropriate security measures to protect your personal
              information from unauthorized access, alteration, disclosure, or
              destruction. Your data is stored securely and accessed only by
              authorized personnel.
            </p>
          </section>

          <section>
            <h2 className="text-2xl mb-4">Image Rights and Usage</h2>
            <p className="opacity-70 leading-relaxed">
              Unless otherwise specified in writing, we retain the right to use
              photographs from your session for promotional purposes, including on
              our website and social media. If you prefer your images not to be
              used publicly, please inform us in writing.
            </p>
          </section>

          <section>
            <h2 className="text-2xl mb-4">Your Rights</h2>
            <p className="opacity-70 leading-relaxed mb-4">You have the right to:</p>
            <ul className="list-disc list-inside space-y-2 opacity-70">
              <li>Access the personal information we hold about you</li>
              <li>Request correction of inaccurate information</li>
              <li>Request deletion of your personal data</li>
              <li>Opt out of marketing communications</li>
              <li>Withdraw consent for image usage</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl mb-4">Contact Us</h2>
            <p className="opacity-70 leading-relaxed">
              If you have any questions about this Privacy Policy or how we handle
              your data, please contact us at hello@photography.com or call us at
              +1 (555) 123-4567.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
