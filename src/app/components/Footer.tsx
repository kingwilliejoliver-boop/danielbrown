import { useState } from "react";
import { X } from "lucide-react";

function Modal({
  open,
  onClose,
  title,
  children,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />
      <div className="relative bg-white rounded-lg max-w-3xl w-full max-h-[85vh] overflow-y-auto p-8 md:p-12">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 hover:opacity-60 transition-opacity"
        >
          <X className="w-5 h-5" />
        </button>
        <h2 className="text-3xl mb-2">{title}</h2>
        <p className="text-sm opacity-50 mb-8">Last updated: February 20, 2026</p>
        {children}
      </div>
    </div>
  );
}

function TermsContent() {
  return (
    <div className="space-y-6">
      <section>
        <h3 className="text-lg font-medium mb-2">1. Agreement to Terms</h3>
        <p className="text-sm opacity-70 leading-relaxed">
          By booking any photography service with Daniel Brown Photography ("the Photographer"), you ("the Client") agree to be bound by these Terms & Conditions. These terms apply to all services offered including but not limited to wedding, event, brand, and commercial photography.
        </p>
      </section>

      <section>
        <h3 className="text-lg font-medium mb-2">2. Booking & Deposit</h3>
        <ul className="list-disc list-inside space-y-1 text-sm opacity-70 leading-relaxed">
          <li>A non-refundable deposit of 20% of the total project cost is required to secure your booking date.</li>
          <li>Your session date is not confirmed until the deposit has been received.</li>
          <li>The remaining balance is due no later than 7 days before the scheduled session.</li>
        </ul>
      </section>

      <section>
        <h3 className="text-lg font-medium mb-2">3. Cancellation & Rescheduling</h3>
        <ul className="list-disc list-inside space-y-1 text-sm opacity-70 leading-relaxed">
          <li>The 20% deposit is non-refundable under all circumstances.</li>
          <li>Cancellations made 14+ days in advance may receive a credit toward a future session at the Photographer's discretion.</li>
          <li>Cancellations within 14 days of the session forfeit all payments made.</li>
          <li>Rescheduling is subject to availability and must be requested at least 7 days in advance.</li>
        </ul>
      </section>

      <section>
        <h3 className="text-lg font-medium mb-2">4. Session Location</h3>
        <p className="text-sm opacity-70 leading-relaxed">
          Sessions take place at the Client's preferred location within the Denver, Colorado area (up to 40 miles). The Photographer can recommend studio spaces upon request but does not own, operate, or assume liability for any third-party studio. Any studio rental fees are the Client's responsibility.
        </p>
      </section>

      <section>
        <h3 className="text-lg font-medium mb-2">5. Delivery & Editing</h3>
        <ul className="list-disc list-inside space-y-1 text-sm opacity-70 leading-relaxed">
          <li>Final edited images are delivered digitally within 2–4 weeks of the session unless otherwise agreed.</li>
          <li>All images are professionally edited in the Photographer's signature style.</li>
          <li>Raw/unedited files are not included and will not be provided.</li>
          <li>The number of delivered images corresponds to the package selected.</li>
        </ul>
      </section>

      <section>
        <h3 className="text-lg font-medium mb-2">6. Copyright & Usage Rights</h3>
        <ul className="list-disc list-inside space-y-1 text-sm opacity-70 leading-relaxed">
          <li>The Photographer retains full copyright of all images produced.</li>
          <li>The Client receives a personal, non-exclusive license to use delivered images for personal use.</li>
          <li>Commercial use of images requires separate written authorization and may involve additional fees.</li>
          <li>The Photographer reserves the right to use images for portfolio, website, and social media promotion.</li>
        </ul>
      </section>

      <section>
        <h3 className="text-lg font-medium mb-2">7. Model Release</h3>
        <p className="text-sm opacity-70 leading-relaxed">
          By participating in a session, the Client grants permission for the Photographer to use resulting images for marketing and promotional purposes. Clients may opt out in writing prior to the session. Sessions involving minors require written parental or guardian consent.
        </p>
      </section>

      <section>
        <h3 className="text-lg font-medium mb-2">8. Liability</h3>
        <p className="text-sm opacity-70 leading-relaxed">
          The Photographer takes reasonable precautions including backup equipment and data redundancy. However, the Photographer is not liable for circumstances beyond reasonable control including but not limited to equipment malfunction, data loss, severe weather, or force majeure events. In the event of such circumstances, liability is limited to a refund of fees paid for the affected session.
        </p>
      </section>

      <section>
        <h3 className="text-lg font-medium mb-2">9. Payment Methods</h3>
        <p className="text-sm opacity-70 leading-relaxed">
          We accept payment via credit/debit card, electronic transfer, and other approved methods. All prices are quoted in USD. Late payments may result in postponement or cancellation of the session.
        </p>
      </section>

      <section>
        <h3 className="text-lg font-medium mb-2">10. Amendments</h3>
        <p className="text-sm opacity-70 leading-relaxed">
          These terms may be updated at any time. Changes will be posted on our website and communicated to existing clients with active bookings. Continued use of our services constitutes acceptance of updated terms.
        </p>
      </section>

      <section>
        <h3 className="text-lg font-medium mb-2">Contact</h3>
        <p className="text-sm opacity-70 leading-relaxed">
          Questions about these terms? Reach out at shotbydbrown@yahoo.com or call 303-848-1179.
        </p>
      </section>
    </div>
  );
}

function PrivacyContent() {
  return (
    <div className="space-y-6">
      <section>
        <h3 className="text-lg font-medium mb-2">1. Introduction</h3>
        <p className="text-sm opacity-70 leading-relaxed">
          Daniel Brown Photography ("we," "us," "the Photographer") values your privacy. This Privacy Policy describes how we collect, use, store, and protect your personal information when you use our website or engage our photography services.
        </p>
      </section>

      <section>
        <h3 className="text-lg font-medium mb-2">2. Information We Collect</h3>
        <ul className="list-disc list-inside space-y-1 text-sm opacity-70 leading-relaxed">
          <li>Full name, email address, and phone number provided during booking or inquiry.</li>
          <li>Billing and payment information processed through secure third-party payment providers.</li>
          <li>Session details including date, location, and package preferences.</li>
          <li>Photographs and images captured during your session.</li>
          <li>Website analytics data (cookies, page views, device information).</li>
        </ul>
      </section>

      <section>
        <h3 className="text-lg font-medium mb-2">3. How We Use Your Information</h3>
        <ul className="list-disc list-inside space-y-1 text-sm opacity-70 leading-relaxed">
          <li>To schedule, manage, and deliver photography services.</li>
          <li>To process payments and maintain accurate financial records.</li>
          <li>To communicate with you about your booking, including confirmations and follow-ups.</li>
          <li>To improve our website and the quality of services we offer.</li>
          <li>To send promotional offers or updates (only with your explicit consent).</li>
        </ul>
      </section>

      <section>
        <h3 className="text-lg font-medium mb-2">4. Data Sharing</h3>
        <p className="text-sm opacity-70 leading-relaxed">
          We do not sell, rent, or trade your personal information. We may share limited data with trusted third-party service providers (e.g., payment processors, email platforms) solely to fulfill our services. These providers are contractually obligated to protect your data.
        </p>
      </section>

      <section>
        <h3 className="text-lg font-medium mb-2">5. Data Security</h3>
        <p className="text-sm opacity-70 leading-relaxed">
          We implement industry-standard security measures to protect your information from unauthorized access, loss, or misuse. Payment information is handled exclusively by PCI-compliant third-party processors and is never stored on our servers.
        </p>
      </section>

      <section>
        <h3 className="text-lg font-medium mb-2">6. Image Rights & Usage</h3>
        <p className="text-sm opacity-70 leading-relaxed">
          Images from your session may be used on our website, social media, and marketing materials unless you opt out in writing prior to the session. We respect your preferences and will promptly remove any images upon written request.
        </p>
      </section>

      <section>
        <h3 className="text-lg font-medium mb-2">7. Data Retention</h3>
        <p className="text-sm opacity-70 leading-relaxed">
          We retain your personal information and session images for a reasonable period to fulfill our contractual obligations and comply with legal requirements. You may request deletion of your data at any time by contacting us directly.
        </p>
      </section>

      <section>
        <h3 className="text-lg font-medium mb-2">8. Your Rights</h3>
        <ul className="list-disc list-inside space-y-1 text-sm opacity-70 leading-relaxed">
          <li>Access the personal data we hold about you.</li>
          <li>Request correction of inaccurate or incomplete information.</li>
          <li>Request deletion of your personal data.</li>
          <li>Opt out of marketing communications at any time.</li>
          <li>Withdraw consent for promotional use of your images.</li>
        </ul>
      </section>

      <section>
        <h3 className="text-lg font-medium mb-2">9. Cookies</h3>
        <p className="text-sm opacity-70 leading-relaxed">
          Our website may use cookies to improve your browsing experience and gather anonymous usage analytics. You can disable cookies in your browser settings at any time.
        </p>
      </section>

      <section>
        <h3 className="text-lg font-medium mb-2">Contact</h3>
        <p className="text-sm opacity-70 leading-relaxed">
          For questions about this Privacy Policy or to exercise your data rights, contact us at shotbydbrown@yahoo.com or call 303-848-1179.
        </p>
      </section>
    </div>
  );
}

export function Footer() {
  const [showTerms, setShowTerms] = useState(false);
  const [showPrivacy, setShowPrivacy] = useState(false);

  return (
    <>
      <footer className="border-t border-black/10 mt-20">
        <div className="max-w-6xl mx-auto px-6 py-12">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            <div>
              <p className="text-sm opacity-60">
                © 2026 Daniel Brown Photography. All rights reserved.
              </p>
            </div>
            <div className="flex gap-6">
              <button
                onClick={() => setShowPrivacy(true)}
                className="text-sm hover:opacity-60 transition-opacity"
              >
                Privacy Policy
              </button>
              <button
                onClick={() => setShowTerms(true)}
                className="text-sm hover:opacity-60 transition-opacity"
              >
                Terms & Conditions
              </button>
            </div>
          </div>
        </div>
      </footer>

      <Modal
        open={showPrivacy}
        onClose={() => setShowPrivacy(false)}
        title="Privacy Policy"
      >
        <PrivacyContent />
      </Modal>

      <Modal
        open={showTerms}
        onClose={() => setShowTerms(false)}
        title="Terms & Conditions"
      >
        <TermsContent />
      </Modal>
    </>
  );
}
