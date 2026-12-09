"use client";

import { usePathname } from "next/navigation";
import { Link } from "@/i18n/navigation";
import LocaleSwitcher from "./LocaleSwitcher";

const PHONE_DISPLAY = "+234 813 598 0311";
const PHONE_TEL = "+2348135980311";
const EMAIL = "j.sylvester@eduxellence.org";
const ENTITY_NAME = "Eduxellence Solutions Bright Horizon Limited";
const RC_NUMBER = "RC 9452667";
const ADDRESS = "Beside Jamil Hotel, Azare, Bauchi State / Mararaba, Nasarawa State, Nigeria";

export default function SiteFooter() {
  const pathname = usePathname();

  // Keep authenticated dashboards uncluttered
  if (pathname?.includes("/dashboard")) return null;

  return (
    <footer>
      <p className="footer-brand">
        Eduxellence <strong>Solutions</strong>
      </p>
      <p>
        Copyright {new Date().getFullYear()} {ENTITY_NAME} ({RC_NUMBER}). All rights reserved.
      </p>
      <p>{ADDRESS}</p>

      <nav className="footer-links" aria-label="Eduxellence solutions">
        <a href="https://clean.eduxellence.org" target="_blank" rel="noopener noreferrer">Clean</a>
        <a href="https://stats.eduxellence.org" target="_blank" rel="noopener noreferrer">Stats</a>
        <a href="https://experts.eduxellence.org" target="_blank" rel="noopener noreferrer">Experts</a>
        <a href="https://results.eduxellence.org" target="_blank" rel="noopener noreferrer">Results</a>
        <Link href="/terms">Terms of Service</Link>
        <Link href="/privacy">Privacy Policy</Link>
        <Link href="/refund">Refund Policy</Link>
        <a href="/sitemap">Sitemap</a>
      </nav>

      <div style={{ marginTop: "0.75rem" }}>
        <LocaleSwitcher />
      </div>

      <div className="footer-credit">
        <p className="footer-credit-name">
          Designed and Developed by {ENTITY_NAME} ({RC_NUMBER}).
        </p>
        <p className="footer-contact">
          <a href={`tel:${PHONE_TEL}`}>Phone: {PHONE_DISPLAY}</a>
          <a href={`mailto:${EMAIL}`}>Email: {EMAIL}</a>
        </p>
      </div>
    </footer>
  );
}
