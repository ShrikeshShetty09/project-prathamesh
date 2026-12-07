import type { Metadata } from "next";
import { LegalPageLayout } from "@/components/LegalPageLayout";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Privacy Policy for Devamrut Farms — how we collect, use, and protect personal data.",
};

export default function PrivacyPolicyPage() {
  return (
    <LegalPageLayout title="Privacy Policy" lastUpdated="Last updated: April 2026">
      <section>
        <h2 className="text-2xl font-bold text-[rgb(var(--saffron-dark))] mb-3">
          1. Introduction
        </h2>
        <p>
          Devamrut Farms (&quot;we&quot;, &quot;our&quot;, or &quot;us&quot;)
          operates the website. This page informs you of our policies regarding
          the collection, use, and disclosure of personal data when you use our
          Service and the choices you have associated with that data.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-[rgb(var(--saffron-dark))] mb-3">
          2. Information Collection and Use
        </h2>
        <p className="mb-3">
          We collect several different types of information for various purposes
          to provide and improve our Service to you.
        </p>
        <ul className="list-disc pl-6 space-y-2">
          <li>Personal Data: Name, email, phone number, address</li>
          <li>Usage Data: Browser type, IP address, pages visited</li>
          <li>
            Payment Information: Processed securely through third-party
            providers
          </li>
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-[rgb(var(--saffron-dark))] mb-3">
          3. Use of Data
        </h2>
        <p className="mb-3">
          Devamrut uses the collected data for various purposes:
        </p>
        <ul className="list-disc pl-6 space-y-2">
          <li>To provide and maintain our Service</li>
          <li>To notify you about changes to our Service</li>
          <li>To provide customer support</li>
          <li>
            To gather analysis or valuable information for improving our Service
          </li>
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-[rgb(var(--saffron-dark))] mb-3">
          4. Security of Data
        </h2>
        <p>
          The security of your data is important to us but remember that no
          method of transmission over the Internet or method of electronic
          storage is 100% secure. While we strive to use commercially acceptable
          means to protect your Personal Data, we cannot guarantee its absolute
          security.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-[rgb(var(--saffron-dark))] mb-3">
          5. Contact Us
        </h2>
        <p>
          If you have any questions about this Privacy Policy, please contact us
          at privacy@devamrut.com
        </p>
      </section>
    </LegalPageLayout>
  );
}
