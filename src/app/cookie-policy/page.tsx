import type { Metadata } from "next";
import { LegalPageLayout } from "@/components/LegalPageLayout";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description: "Cookie Policy for Devamrut Farms.",
};

export default function CookiePolicyPage() {
  return (
    <LegalPageLayout title="Cookie Policy" lastUpdated="Last updated: April 2026">
      <section>
        <h2 className="text-2xl font-bold text-[rgb(var(--saffron-dark))] mb-3">
          What Are Cookies?
        </h2>
        <p>
          Cookies are small files that are downloaded on your device when you
          access our website. They allow us to recognize your device and store
          information about your preferences and activities on our site.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-[rgb(var(--saffron-dark))] mb-3">
          How We Use Cookies
        </h2>
        <p className="mb-3">We use cookies for the following purposes:</p>
        <ul className="list-disc pl-6 space-y-2">
          <li>Authentication and security</li>
          <li>Remembering your preferences and settings</li>
          <li>Understanding how you use our website</li>
          <li>Improving our website&apos;s functionality and user experience</li>
          <li>Marketing and analytics purposes</li>
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-[rgb(var(--saffron-dark))] mb-3">
          Types of Cookies
        </h2>
        <p className="mb-3">We use different types of cookies:</p>
        <ul className="list-disc pl-6 space-y-2">
          <li>
            <strong>Essential Cookies:</strong> Required for site functionality
          </li>
          <li>
            <strong>Performance Cookies:</strong> Help us understand how
            visitors use our site
          </li>
          <li>
            <strong>Functional Cookies:</strong> Remember your choices and
            preferences
          </li>
          <li>
            <strong>Marketing Cookies:</strong> Used for advertising and
            tracking
          </li>
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-[rgb(var(--saffron-dark))] mb-3">
          Managing Your Cookies
        </h2>
        <p>
          Most web browsers allow you to control cookies through their settings.
          You can choose to accept or reject cookies, but please note that
          refusing cookies may affect your ability to use certain features of
          our website.
        </p>
        <p className="mt-3 mb-2">To manage cookies:</p>
        <ul className="list-disc pl-6 space-y-2">
          <li>Check your browser&apos;s privacy settings</li>
          <li>Look for &quot;Cookie Settings&quot; or &quot;Privacy Settings&quot;</li>
          <li>Select which types of cookies you want to allow</li>
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-[rgb(var(--saffron-dark))] mb-3">
          Third-Party Cookies
        </h2>
        <p>
          We may allow third parties (such as analytics providers and
          advertising partners) to place cookies on your device. These third
          parties are responsible for their own cookie policies and practices.
          We encourage you to review their privacy policies.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-[rgb(var(--saffron-dark))] mb-3">
          Updates to This Policy
        </h2>
        <p>
          We may update this Cookie Policy from time to time. Changes will be
          effective immediately upon posting to the website. Your continued use
          of our site indicates your acceptance of the updated policy.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-[rgb(var(--saffron-dark))] mb-3">
          Contact Us
        </h2>
        <p>
          If you have questions about our Cookie Policy, please contact us at
          privacy@devamrut.com
        </p>
      </section>
    </LegalPageLayout>
  );
}
