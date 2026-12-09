import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";

export const metadata: Metadata = {
  title: "Terms of Service | Eduxellence Solutions Bright Horizon Limited",
  description:
    "Terms of Service for Eduxellence Solutions Bright Horizon Limited (RC 9452667) and experts.eduxellence.org.",
};

export default async function TermsPage({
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
        <h1 className="mt-2 text-3xl font-bold text-slate-950">Terms of Service</h1>
        <p className="mt-2 text-sm text-slate-600">
          Effective 1 July 2025 &middot; Last Updated December 2026
        </p>
      </div>

      <section className="space-y-6 text-sm leading-7 text-slate-700">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">1. Company &amp; Platform Scope</h2>
          <p className="mt-1">
            These Terms govern your access to and use of <strong>experts.eduxellence.org</strong> and
            related services operated by <strong>Eduxellence Solutions Bright Horizon Limited</strong>{" "}
            (RC 9452667), located at Beside Jamil Hotel, Azare, Bauchi State / Mararaba, Nasarawa
            State, Nigeria.
          </p>
        </div>

        <div>
          <h2 className="text-lg font-semibold text-slate-900">2. Expert &amp; Analytical Services</h2>
          <p className="mt-1">
            Clients may engage experts for remote research assistance, statistical analysis, data
            cleaning, econometrics, software/analytics support, and related advisory services. Work
            commences once project scope, pricing, and required payment or milestone terms are
            confirmed.
          </p>
        </div>

        <div>
          <h2 className="text-lg font-semibold text-slate-900">3. Payments &amp; Billing</h2>
          <p className="mt-1">
            All service fees are stated before payment. Payments are processed via authorized payment
            gateways including Paystack, Flutterwave, Payoneer, or bank transfer. Where milestone or
            deposit schedules apply to larger engagements, terms are confirmed in writing prior to work
            starting.
          </p>
        </div>

        <div>
          <h2 className="text-lg font-semibold text-slate-900">4. Cancellations, Revisions &amp; Refunds</h2>
          <p className="mt-1">
            Revisions within agreed scope, pre-work cancellation rules, and refund conditions are set
            out in our{" "}
            <Link href="/refund" className="font-medium text-amber-700 underline">
              Refund Policy
            </Link>
            .
          </p>
        </div>

        <div>
          <h2 className="text-lg font-semibold text-slate-900">5. Intellectual Property &amp; Acceptable Use</h2>
          <p className="mt-1">
            Upon full payment, clients receive agreed usage or ownership rights to custom project
            deliverables, while Eduxellence Solutions Bright Horizon Limited retains rights to its
            underlying tools, frameworks, and methodologies. You agree not to misuse the platform or
            submit unlawful data.
          </p>
        </div>

        <div>
          <h2 className="text-lg font-semibold text-slate-900">6. Governing Law &amp; Contact</h2>
          <p className="mt-1">
            These Terms are governed by the laws of the Federal Republic of Nigeria. For questions,
            contact{" "}
            <a
              href="mailto:j.sylvester@eduxellence.org"
              className="font-medium text-amber-700 underline"
            >
              j.sylvester@eduxellence.org
            </a>{" "}
            or review our{" "}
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