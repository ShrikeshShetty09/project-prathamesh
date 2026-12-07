import type { Metadata } from "next";
import { LegalPageLayout } from "@/components/LegalPageLayout";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Terms of Service for Devamrut Farms.",
};

export default function TermsOfServicePage() {
  return (
    <LegalPageLayout
      title="Terms of Service"
      lastUpdated="Last updated: April 2026"
    >
      <section>
        <h2 className="text-2xl font-bold text-[rgb(var(--saffron-dark))] mb-3">
          1. Acceptance of Terms
        </h2>
        <p>
          By accessing and using Devamrut Farms, you accept and agree to be
          bound by the terms and provision of this agreement. If you do not
          agree to abide by the above, please do not use this service.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-[rgb(var(--saffron-dark))] mb-3">
          2. Use License
        </h2>
        <p className="mb-3">
          Permission is granted to temporarily download one copy of the
          materials (information or software) on Devamrut&apos;s website for
          personal, non-commercial transitory viewing only. This is the grant of
          a license, not a transfer of title, and under this license you may
          not:
        </p>
        <ul className="list-disc pl-6 space-y-2">
          <li>Modify or copy the materials</li>
          <li>
            Use the materials for any commercial purpose or for any public
            display
          </li>
          <li>
            Attempt to decompile or reverse engineer any software contained on
            the website
          </li>
          <li>
            Remove any copyright or other proprietary notations from the materials
          </li>
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-[rgb(var(--saffron-dark))] mb-3">
          3. Disclaimer
        </h2>
        <p>
          The materials on Devamrut&apos;s website are provided on an &apos;as
          is&apos; basis. Devamrut makes no warranties, expressed or implied, and
          hereby disclaims and negates all other warranties including, without
          limitation, implied warranties or conditions of merchantability,
          fitness for a particular purpose, or non-infringement of intellectual
          property or other violation of rights.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-[rgb(var(--saffron-dark))] mb-3">
          4. Limitations
        </h2>
        <p>
          In no event shall Devamrut or its suppliers be liable for any damages
          (including, without limitation, damages for loss of data or profit, or
          due to business interruption) arising out of the use or inability to
          use the materials on Devamrut&apos;s website.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-[rgb(var(--saffron-dark))] mb-3">
          5. Accuracy of Materials
        </h2>
        <p>
          The materials appearing on Devamrut&apos;s website could include
          technical, typographical, or photographic errors. Devamrut does not
          warrant that any of the materials on its website are accurate,
          complete, or current. Devamrut may make changes to the materials
          contained on its website at any time without notice.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-[rgb(var(--saffron-dark))] mb-3">
          6. Contact Us
        </h2>
        <p>
          If you have any questions about these Terms of Service, please contact
          us at legal@devamrut.com
        </p>
      </section>
    </LegalPageLayout>
  );
}
