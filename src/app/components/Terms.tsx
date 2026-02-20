import { Link } from "react-router";
import { ArrowLeft } from "lucide-react";

export function Terms() {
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

        <h1 className="text-4xl md:text-5xl mb-8">Terms & Conditions</h1>
        <p className="text-sm opacity-60 mb-12">
          Last updated: February 20, 2026
        </p>

        <div className="space-y-8">
          <section>
            <h2 className="text-2xl mb-4">Agreement to Terms</h2>
            <p className="opacity-70 leading-relaxed">
              By accessing and using our photography services, you agree to be
              bound by these Terms and Conditions. If you do not agree with any
              part of these terms, please do not use our services.
            </p>
          </section>

          <section>
            <h2 className="text-2xl mb-4">Booking and Deposits</h2>
            <p className="opacity-70 leading-relaxed mb-4">
              All photography sessions require a booking deposit to secure your
              date:
            </p>
            <ul className="list-disc list-inside space-y-2 opacity-70">
              <li>
                A non-refundable deposit of 30% is required at time of booking
              </li>
              <li>
                Full payment is due 7 days before the scheduled session
              </li>
              <li>
                Cancellations must be made at least 14 days in advance for a
                partial refund
              </li>
              <li>
                Rescheduling is subject to availability and may incur additional
                fees
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl mb-4">Photography Services</h2>
            <p className="opacity-70 leading-relaxed">
              We agree to perform photography services in a professional manner.
              The final photographs will be delivered within the timeframe
              specified in your service agreement, typically 4-6 weeks for
              standard packages.
            </p>
          </section>

          <section>
            <h2 className="text-2xl mb-4">Copyright and Usage Rights</h2>
            <p className="opacity-70 leading-relaxed mb-4">
              Unless otherwise stated in writing:
            </p>
            <ul className="list-disc list-inside space-y-2 opacity-70">
              <li>
                The photographer retains full copyright of all images
              </li>
              <li>
                Clients receive a personal usage license for their images
              </li>
              <li>
                Images may not be used for commercial purposes without written
                consent
              </li>
              <li>
                The photographer reserves the right to use images for portfolio
                and promotional purposes
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl mb-4">Image Delivery and Editing</h2>
            <p className="opacity-70 leading-relaxed">
              All delivered images will be professionally edited in our signature
              style. Raw, unedited files are not provided. The number of final
              images delivered will be as specified in your package agreement.
            </p>
          </section>

          <section>
            <h2 className="text-2xl mb-4">Liability</h2>
            <p className="opacity-70 leading-relaxed">
              While we take utmost care with equipment and backup systems, we
              cannot be held liable for circumstances beyond our control,
              including equipment failure, data loss, or force majeure events. Our
              liability is limited to a refund of fees paid.
            </p>
          </section>

          <section>
            <h2 className="text-2xl mb-4">Model Release</h2>
            <p className="opacity-70 leading-relaxed">
              By participating in a photography session, you grant permission for
              the photographer to use the images for marketing and portfolio
              purposes unless you opt out in writing. Minors must have parental
              consent.
            </p>
          </section>

          <section>
            <h2 className="text-2xl mb-4">Weather and Outdoor Sessions</h2>
            <p className="opacity-70 leading-relaxed">
              For outdoor sessions, we will monitor weather conditions and
              reschedule if necessary. The photographer reserves the right to
              postpone sessions due to unsafe weather conditions at no additional
              charge.
            </p>
          </section>

          <section>
            <h2 className="text-2xl mb-4">Amendments</h2>
            <p className="opacity-70 leading-relaxed">
              We reserve the right to update these terms at any time. Any changes
              will be communicated to existing clients and posted on our website.
            </p>
          </section>

          <section>
            <h2 className="text-2xl mb-4">Contact</h2>
            <p className="opacity-70 leading-relaxed">
              For questions about these Terms and Conditions, please contact us at
              hello@photography.com or call +1 (555) 123-4567.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
