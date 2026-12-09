"use client";

import { useState, useRef, useEffect } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import LocaleSwitcher from "../components/LocaleSwitcher";
import { createClient } from "@/lib/supabase/client";

const SOLUTION_KEYS = [
  "research", "data", "software", "mobile", "website",
  "business", "agriculture", "gis", "health", "creative", "professional"
] as const;

function TrustAndTestimonials() {
  const t = useTranslations("Testimonials");
  const tm = useTranslations("Metrics");
  const [metrics, setMetrics] = useState<{ avg_rating: number | null; completed_projects: number; expert_count: number } | null>(null);
  const [testimonials, setTestimonials] = useState<{ client_name: string; project_title: string | null; quote: string; rating: number | null }[]>([]);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        // Created inside the effect so it never runs during server rendering.
        const supabase = createClient();

        const { data: metricsData } = await supabase.rpc("fn_platform_trust_metrics");
        if (!cancelled && metricsData && metricsData[0]) {
          setMetrics(metricsData[0]);
        }

        const { data: testimonialData } = await supabase
          .from("public_testimonials")
          .select("client_name, project_title, quote, rating")
          .eq("approved", true)
          .eq("show_on_homepage", true)
          .order("created_at", { ascending: false })
          .limit(6);
        if (!cancelled) setTestimonials(testimonialData || []);
      } catch (err) {
        console.error("Failed to load trust metrics / testimonials:", err);
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <>
      {metrics && (
        <section style={{ background: "var(--ink)", padding: "3rem 5%" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "2rem", maxWidth: "900px", margin: "0 auto", textAlign: "center" }}>
            <div>
              <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "2.2rem", fontWeight: 700, color: "var(--gold)" }}>
                {metrics.avg_rating ?? "\u2014"}{"\u2605"}
              </div>
              <div style={{ fontSize: "0.8rem", color: "rgba(255,255,255,0.6)" }}>{tm("avg_rating")}</div>
            </div>
            <div>
              <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "2.2rem", fontWeight: 700, color: "var(--gold)" }}>
                {metrics.completed_projects}+
              </div>
              <div style={{ fontSize: "0.8rem", color: "rgba(255,255,255,0.6)" }}>{tm("projects")}</div>
            </div>
            <div>
              <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "2.2rem", fontWeight: 700, color: "var(--gold)" }}>
                {metrics.expert_count}+
              </div>
              <div style={{ fontSize: "0.8rem", color: "rgba(255,255,255,0.6)" }}>{tm("experts")}</div>
            </div>
          </div>
        </section>
      )}

      {testimonials.length > 0 && (
        <section style={{ background: "var(--white)", padding: "70px 5%" }}>
          <div className="section-head center">
            <span className="section-label">{t("label")}</span>
            <h2 className="section-title">{t("title")}</h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "1.5rem", maxWidth: "1100px", margin: "0 auto" }}>
            {testimonials.map((tt, i) => {
              const stars = tt.rating ? Math.min(5, Math.max(0, Math.round(tt.rating))) : 0;
              return (
                <div key={i} style={{ background: "var(--card-bg)", border: "1px solid var(--border)", borderRadius: "12px", padding: "1.5rem" }}>
                  {stars > 0 && (
                    <div style={{ color: "var(--gold)", fontSize: "1.1rem", marginBottom: "0.6rem" }}>
                      {"\u2605".repeat(stars)}
                      {"\u2606".repeat(5 - stars)}
                    </div>
                  )}
                  <p style={{ fontSize: "0.9rem", color: "var(--ink-soft)", marginBottom: "0.75rem" }}>&ldquo;{tt.quote}&rdquo;</p>
                  <p style={{ fontSize: "0.8rem", fontWeight: 600 }}>{tt.client_name}</p>
                  {tt.project_title && <p style={{ fontSize: "0.75rem", color: "var(--muted)" }}>{tt.project_title}</p>}
                </div>
              );
            })}
          </div>
        </section>
      )}
    </>
  );
}

function WhyChooseEduxellence() {
  const t = useTranslations("Why");
  const points = [
    { icon: "\uD83C\uDFAF", key: "managed" },
    { icon: "\u2705", key: "vetted" },
    { icon: "\uD83D\uDD12", key: "secure" },
    { icon: "\uD83D\uDCC8", key: "quality" },
  ] as const;
  return (
    <section style={{ background: "var(--cream)", padding: "70px 5%" }}>
      <div className="section-head center">
        <span className="section-label">{t("label")}</span>
        <h2 className="section-title">{t("title")}</h2>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "1.5rem", maxWidth: "1000px", margin: "0 auto" }}>
        {points.map((p) => (
          <div key={p.key} style={{ textAlign: "center" }}>
            <div style={{ fontSize: "2rem", marginBottom: "0.75rem" }}>{p.icon}</div>
            <div style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, marginBottom: "0.5rem" }}>
              {t(`points.${p.key}.title`)}
            </div>
            <p style={{ fontSize: "0.85rem", color: "var(--muted)" }}>{t(`points.${p.key}.text`)}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default function Home() {
  const tNav = useTranslations("Nav");
  const tHero = useTranslations("Hero");
  const tCTA = useTranslations("CTA");
  const tSol = useTranslations("Solutions");
  const tTools = useTranslations("Tools");
  const tContact = useTranslations("Contact");

  const [menuOpen, setMenuOpen] = useState(false);

  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const serviceRef = useRef<HTMLSelectElement>(null);
  const msgRef = useRef<HTMLTextAreaElement>(null);

  function submitConsult() {
    const name = nameRef.current?.value.trim() || "";
    const email = emailRef.current?.value.trim() || "";
    const service = serviceRef.current?.value || "";
    const msg = msgRef.current?.value.trim() || "";

    if (!name || !service) {
      alert(tContact("alert_missing"));
      return;
    }

    const text = tContact("wa_greeting") + "\n\n" +
      tContact("wa_name") + ": " + name +
      "\n" + tContact("wa_email") + ": " + (email || tContact("wa_not_provided")) +
      "\n" + tContact("wa_service") + ": " + service +
      "\n" + tContact("wa_message") + ": " + (msg || tContact("wa_no_message"));
    const encoded = encodeURIComponent(text);
    window.open("https://wa.me/2348135980311?text=" + encoded, "_blank");
  }

  return (
    <>
      <nav>
        <div className="nav-logo">
          Eduxellence <span>Solutions</span>
        </div>
        <ul className={"nav-links" + (menuOpen ? " open" : "")} onClick={() => setMenuOpen(false)}>
          <li><Link href="/services" style={{ color: "var(--gold)", fontWeight: 600 }}>{tNav("solutions")}</Link></li>
          <li><a href="#tools">{tNav("tools")}</a></li>
          <li><a href="#contact">{tNav("contact")}</a></li>
          <li><Link href="/login">{tNav("login")}</Link></li>
          <li><Link href="/signup" style={{ color: "var(--gold)", fontWeight: 600 }}>{tNav("signup")}</Link></li>
          <li><a href="https://clean.eduxellence.org" target="_blank" rel="noopener noreferrer">{tNav("clean")}</a></li>
          <li><a href="https://stats.eduxellence.org" target="_blank" rel="noopener noreferrer">{tNav("stats")}</a></li>
          <li><a href="https://results.eduxellence.org" target="_blank" rel="noopener noreferrer" style={{ color: "var(--gold)", fontWeight: 600 }}>{tNav("results")}</a></li>
        </ul>
        <LocaleSwitcher />
        <a href="https://wa.me/2348135980311?text=Hello%2C%20I%27d%20like%20to%20book%20a%20free%20consultation" target="_blank" rel="noopener noreferrer" className="nav-cta">{tNav("cta")}</a>
        <div className={"hamburger" + (menuOpen ? " open" : "")} onClick={() => setMenuOpen((p) => !p)}>
          <span></span>
          <span></span>
          <span></span>
        </div>
      </nav>

      <section className="hero">
        <div style={{ position: "relative", zIndex: 1 }}>
          <div className="hero-badge">{tHero("badge")}</div>
          <h1>
            {tHero("title_1")} <em>{tHero("title_2")}</em>
          </h1>
          <p>{tHero("sub")}</p>
          <div className="hero-actions">
            <Link href="/services" className="btn-primary">{tHero("cta_primary")}</Link>
            <a href="https://wa.me/2348135980311?text=Hello%2C%20I%20need%20help%20with%20a%20project" target="_blank" rel="noopener noreferrer" className="btn-outline">{tHero("cta_secondary")}</a>
          </div>
        </div>
      </section>

      <TrustAndTestimonials />
      <WhyChooseEduxellence />

      <section className="cta-section">
        <h2>{tCTA("title")}</h2>
        <p>{tCTA("sub")}</p>
        <a href="https://wa.me/2348135980311?text=Hello%2C%20I%27d%20like%20to%20get%20started" target="_blank" rel="noopener noreferrer" className="cta-btn">
          {tCTA("button")}
        </a>
      </section>

      <section id="services" style={{ background: "var(--white)" }}>
        <div className="section-head center">
          <span className="section-label">{tSol("label")}</span>
          <h2 className="section-title">{tSol("title")}</h2>
          <p className="section-sub">{tSol("sub")}</p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "1.25rem", maxWidth: "1200px", margin: "0 auto" }}>
          {SOLUTION_KEYS.map((key) => (
            <Link
              key={key}
              href="/services"
              style={{
                display: "block",
                border: "1px solid var(--border)",
                borderRadius: "10px",
                padding: "1.5rem",
                textDecoration: "none",
                color: "var(--ink)",
                background: "var(--card-bg)",
                transition: "box-shadow 0.2s, transform 0.2s",
              }}
            >
              <div style={{ width: "42px", height: "42px", borderRadius: "8px", background: "var(--gold)", color: "var(--ink)", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, marginBottom: "1rem", textTransform: "uppercase" }}>
                {key.charAt(0)}
              </div>
              <div style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: "1.05rem", marginBottom: "0.4rem" }}>
                {tSol(`items.${key}.title`)}
              </div>
              <p style={{ fontSize: "0.82rem", color: "var(--muted)", marginBottom: "0.75rem" }}>{tSol(`items.${key}.description`)}</p>
              <div style={{ fontSize: "0.8rem", fontWeight: 600, color: "var(--gold-dark)" }}>{tSol(`items.${key}.startingPrice`)}</div>
            </Link>
          ))}
        </div>

        <div style={{ textAlign: "center", marginTop: "2.5rem" }}>
          <Link href="/services" className="btn-primary" style={{ display: "inline-flex" }}>
            {tSol("view_all")}
          </Link>
        </div>
      </section>

      <section id="tools" style={{ background: "var(--cream)" }}>
        <div className="section-head center">
          <span className="section-label">{tTools("label")}</span>
          <h2 className="section-title">{tTools("title")}</h2>
          <p className="section-sub">{tTools("sub")}</p>
        </div>
        <div className="tools-grid">
          <div className="tool-item">SPSS</div>
          <div className="tool-item">EViews</div>
          <div className="tool-item">Excel</div>
          <div className="tool-item">Python</div>
          <div className="tool-item">R</div>
          <div className="tool-item">Power BI</div>
        </div>
      </section>

      <section id="contact" className="contact-bg">
        <div className="section-head center">
          <span className="section-label">{tContact("label")}</span>
          <h2 className="section-title">{tContact("title")}</h2>
          <p className="section-sub">{tContact("sub")}</p>
        </div>
        <div className="contact-grid">
          <div>
            <div className="contact-links">
              <a href="tel:+2348135980311" className="contact-link">
                <div className="contact-link-icon">P</div>
                <div className="contact-link-text">
                  <div className="contact-link-label">{tContact("phone")}</div>
                  <div className="contact-link-value">+234 813 598 0311</div>
                </div>
              </a>
              <a href="https://wa.me/2348135980311?text=Hello%2C%20I%20need%20help%20with%20a%20project" target="_blank" rel="noopener noreferrer" className="contact-link">
                <div className="contact-link-icon">W</div>
                <div className="contact-link-text">
                  <div className="contact-link-label">{tContact("whatsapp")}</div>
                  <div className="contact-link-value">+234 813 598 0311</div>
                </div>
              </a>
              <a href="mailto:eduxellencesolutions@gmail.com" className="contact-link">
                <div className="contact-link-icon">E</div>
                <div className="contact-link-text">
                  <div className="contact-link-label">{tContact("email")}</div>
                  <div className="contact-link-value">eduxellencesolutions@gmail.com</div>
                </div>
              </a>
              <a href="https://results.eduxellence.org" target="_blank" rel="noopener noreferrer" className="contact-link" style={{ borderColor: "var(--gold)", background: "var(--gold-light)" }}>
                <div className="contact-link-icon" style={{ background: "var(--gold)", color: "white" }}>R</div>
                <div className="contact-link-text">
                  <div className="contact-link-label">{tContact("live_platform")}</div>
                  <div className="contact-link-value" style={{ color: "var(--gold-dark)" }}>results.eduxellence.org</div>
                </div>
              </a>
            </div>
            <div className="social-row">
              <a href="https://www.facebook.com/share/1CoVcFnsEK/" target="_blank" rel="noopener noreferrer" className="social-btn">Facebook</a>
              <a href="https://www.linkedin.com/in/jeremiah-sylvester-4aa906414" target="_blank" rel="noopener noreferrer" className="social-btn">LinkedIn</a>
              <a href="https://x.com/eduxelsolutions" target="_blank" rel="noopener noreferrer" className="social-btn">Twitter/X</a>
            </div>
            <p style={{ fontSize: "0.78rem", color: "var(--muted)", marginTop: "1rem" }}>
              {tContact("location")}
            </p>
          </div>
          <div className="consult-box">
            <h3>{tContact("form_title")}</h3>
            <p>{tContact("form_sub")}</p>
            <div className="consult-form">
              <input type="text" placeholder={tContact("form_name")} ref={nameRef} />
              <input type="email" placeholder={tContact("form_email")} ref={emailRef} />
              <select ref={serviceRef} defaultValue="">
                <option value="" disabled>{tContact("form_select")}</option>
                {SOLUTION_KEYS.map((key) => (
                  <option key={key}>{tSol(`items.${key}.title`)}</option>
                ))}
              </select>
              <textarea placeholder={tContact("form_message")} ref={msgRef}></textarea>
              <button className="consult-submit" onClick={submitConsult}>{tContact("form_submit")}</button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}