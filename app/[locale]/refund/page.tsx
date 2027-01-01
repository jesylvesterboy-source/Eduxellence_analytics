import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";

export const metadata: Metadata = {
  title: "Refund Policy | Eduxellence Solutions Bright Horizon Limited",
  description:
    "Refund and cancellation policy for digital and consulting services on experts.eduxellence.org.",
};

export default async function RefundPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <main className="mx-auto max-w-4xl px-4 py-12 text-slate-800">
      <div className="mb-8 border-b border-slate-200 pb-6">
        <p className="text-xs font-semibold uppercase tracking-wider text-amber-700">
          Legal &middot; Eduxellence Solutions Bright Horizon Limited (RC 9452667)
        </p>
        <h1 className="mt-2 text-3xl font-bold text-slate-950">Refund Policy</h1>
        <p className="mt-2 text-sm text-slate-600">
          Effective 1 July 2025 &middot; Last Updated December 2026
        </p>
      </div>

      <section className="space-y-6 text-sm leading-7 text-slate-700">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">1. Digital &amp; Consulting Services</h2>
          <p className="mt-1">
            <strong>Eduxellence Solutions Bright Horizon Limited</strong> (RC 9452667) provides
            digital analytics tools and remote expert consulting. Because work involves dedicated time
            and digital delivery, payments are generally non-refundable once work has commenced,
            deliverables have been provided, or a subscription period is active, except as stated
            below.
          </p>
        </div>

        <div>
          <h2 className="text-lg font-semibold text-slate-900">2. Revisions Within Agreed Scope</h2>
          <p className="mt-1">
            If a delivered report, analysis, or output materially falls short of the agreed project
            scope, we provide scope-aligned revisions within 7 days of delivery at no extra cost.
          </p>
        </div>

        <div>
          <h2 className="text-lg font-semibold text-slate-900">3. Cancellations, Duplicate Charges &amp; Refunds</h2>
          <p className="mt-1">
            Full or prorated refunds or credits may apply if an order is cancelled before work begins
            (within 24 hours of payment), if a duplicate payment occurs due to a billing/gateway
            error, or if we are unable to deliver the agreed service.
          </p>
        </div>

        <div>
          <h2 className="text-lg font-semibold text-slate-900">4. How to Request Support</h2>
          <p className="mt-1">
            Email{" "}
            <a
              href="mailto:j.sylvester@eduxellence.org"
              className="font-medium text-amber-700 underline"
            >
              j.sylvester@eduxellence.org
            </a>{" "}
            with your payment reference and details. Also see our{" "}
            <Link href="/terms" className="font-medium text-amber-700 underline">
              Terms of Service
            </Link>{" "}
            and{" "}
            <Link href="/privacy" className="font-medium text-amber-700 underline">
              Privacy Policy
            </Link>
            .
          </p>
        </div>
      </section>
    </main>
  );
}