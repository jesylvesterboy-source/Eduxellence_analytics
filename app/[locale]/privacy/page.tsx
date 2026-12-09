import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";

export const metadata: Metadata = {
  title: "Privacy Policy | Eduxellence Solutions Bright Horizon Limited",
  description:
    "Privacy Policy for Eduxellence Solutions Bright Horizon Limited (RC 9452667) under the Nigeria Data Protection Act (NDPA).",
};

export default async function PrivacyPage({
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
        <h1 className="mt-2 text-3xl font-bold text-slate-950">Privacy Policy</h1>
        <p className="mt-2 text-sm text-slate-600">
          Effective 1 July 2025 &middot; Last Updated December 2026
        </p>
      </div>

      <section className="space-y-6 text-sm leading-7 text-slate-700">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">1. Who We Are</h2>
          <p className="mt-1">
            <strong>Eduxellence Solutions Bright Horizon Limited</strong> (RC 9452667) operates
            platforms and consulting services in Nigeria, with address at Beside Jamil Hotel, Azare,
            Bauchi State / Mararaba, Nasarawa State, Nigeria. We process personal data in alignment
            with the Nigeria Data Protection Act (NDPA).
          </p>
        </div>

        <div>
          <h2 className="text-lg font-semibold text-slate-900">2. Information We Collect</h2>
          <p className="mt-1">
            We collect contact details (name, email, phone, organization), account metadata, project
            briefs or datasets shared for analysis/consulting, and payment references from payment
            processors. We do not store full payment card numbers or CVVs on our servers.
          </p>
        </div>

        <div>
          <h2 className="text-lg font-semibold text-slate-900">3. How We Use Information</h2>
          <p className="mt-1">
            We use your information to deliver requested services, communicate on engagements, process
            payments, prevent fraud, and meet legal obligations. We do not sell personal data or
            client datasets to third-party marketers.
          </p>
        </div>

        <div>
          <h2 className="text-lg font-semibold text-slate-900">4. Data Security, Retention &amp; Rights</h2>
          <p className="mt-1">
            Data is protected with encrypted transport (HTTPS/TLS) and access controls, and retained
            only as needed for service delivery or statutory record-keeping. You may request access,
            correction, or deletion by emailing{" "}
            <a
              href="mailto:j.sylvester@eduxellence.org"
              className="font-medium text-amber-700 underline"
            >
              j.sylvester@eduxellence.org
            </a>
            . See also our{" "}
            <Link href="/terms" className="font-medium text-amber-700 underline">
              Terms of Service
            </Link>{" "}
            and{" "}
            <Link href="/refund" className="font-medium text-amber-700 underline">
              Refund Policy
            </Link>
            .
          </p>
        </div>
      </section>
    </main>
  );
}