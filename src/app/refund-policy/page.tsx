import type { Metadata } from "next";
import { LegalPageLayout } from "@/components/LegalPageLayout";

export const metadata: Metadata = {
  title: "Refund Policy",
  description: "Refund and Return Policy for Devamrut Farms.",
};

export default function RefundPolicyPage() {
  return (
    <LegalPageLayout title="Refund Policy" lastUpdated="Last updated: April 2026">
      <section>
        <h2 className="text-2xl font-bold text-[rgb(var(--saffron-dark))] mb-3">
          Return Window
        </h2>
        <p>
          At Devamrut, we want you to be completely satisfied with your
          purchase. If you&apos;re not happy with your order, you can return it
          within 7 days of delivery for a full refund or exchange.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-[rgb(var(--saffron-dark))] mb-3">
          Eligibility for Returns
        </h2>
        <p className="mb-3">To be eligible for a return, your item must be:</p>
        <ul className="list-disc pl-6 space-y-2">
          <li>Unused and in original condition</li>
          <li>In original packaging</li>
          <li>With all tags and seals intact</li>
          <li>For perishable items: returned within 2 days if defective</li>
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-[rgb(var(--saffron-dark))] mb-3">
          Non-Returnable Items
        </h2>
        <p className="mb-3">Certain items cannot be returned:</p>
        <ul className="list-disc pl-6 space-y-2">
          <li>Opened or used food products</li>
          <li>Items purchased during clearance or final sale</li>
          <li>Custom or made-to-order products</li>
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-[rgb(var(--saffron-dark))] mb-3">
          Return Process
        </h2>
        <ol className="list-decimal pl-6 space-y-2">
          <li>Contact support at returns@devamrut.com with your order number</li>
          <li>Receive return authorization and shipping label</li>
          <li>Pack item securely and ship to us</li>
          <li>Once received and inspected, we&apos;ll process your refund</li>
        </ol>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-[rgb(var(--saffron-dark))] mb-3">
          Refund Timeline
        </h2>
        <p>
          After we receive and inspect your return, we&apos;ll send you a refund
          to your original payment method. Refunds typically appear within 5-7
          business days depending on your bank.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-[rgb(var(--saffron-dark))] mb-3">
          Damaged or Defective Items
        </h2>
        <p>
          If you received a damaged or defective item, please contact us
          immediately at support@devamrut.com with photos. We&apos;ll provide a
          replacement or full refund at no cost to you.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-[rgb(var(--saffron-dark))] mb-3">
          Contact Us
        </h2>
        <p>
          Have questions about our refund policy? Reach out to
          returns@devamrut.com or call 1-800-DEVAMRUT
        </p>
      </section>
    </LegalPageLayout>
  );
}
