"use client";

import React from 'react';
import Header from './Header';
import Link from 'next/link';
import Footer from './Footer';
import puertoricoData from '@/public/data/puertorico.json';

const category = "puerto rico";
const slug = "how-the-puerto-rico-case-reached-a-misdemeanor-plea-and-a-bid-for-clemency";

const bodyStyle: React.CSSProperties = {
  marginBottom: "16px",
  color: "#27272a",
  fontFamily: "var(--font-roboto-slab), 'Roboto Slab', Georgia, serif",
  fontSize: "15.5px",
  lineHeight: "1.55",
};

const PuertoRicoPleaClemencyArticle: React.FC = () => (
  <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", width: "100%", backgroundColor: "#ffffff" }}>
    <Header activeCategory={category} />

    <main style={{ backgroundColor: "#ffffff", flexGrow: 1 }}>
      <div className="fn-art-container">
        {/* ── ARTICLE HEADER ── */}
        <header className="fn-art-header">
          <div className="fn-art-breadcrumbs">
            <Link href="/">Home</Link>
            <span>/</span>
            <Link href="/puertorico">Puerto Rico</Link>
            <span>/</span>
            <span className="fn-art-breadcrumb-slug" title={slug}>{slug}</span>
          </div>

          <span className="fn-art-cat-badge">OPINION AND ANALYSIS</span>
          <h1
            className="fn-art-title"
            style={{
              fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif",
              fontSize: "2.35rem",
              fontWeight: 800,
              lineHeight: 1.25,
              color: "#000000",
              margin: "14px 0",
              letterSpacing: "-0.02em",
            }}
          >
            How the Puerto Rico case reached a misdemeanor plea and a bid for clemency
          </h1>

          <p
            className="fn-art-subtitle"
            style={{
              fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif",
              fontStyle: "italic",
              fontSize: "1.05rem",
              lineHeight: 1.6,
              color: "#334155",
              marginBottom: "22px",
            }}
          >
            Sources connected to the case describe Washington discussions over withdrawing the original charges. Former FBI agent Mark Rossini said the defendants ultimately pleaded guilty to a misdemeanor in good faith and saw no other option.
          </p>

          <div className="fn-art-meta-row">
            <div className="fn-art-author-info">
              <div>
                <div className="fn-art-author-name">Editorial Desk</div>
                <div className="fn-art-author-role">Puerto Rico Affairs · Legal Analysis</div>
              </div>
            </div>
            <div className="fn-art-meta-details">
              <div className="fn-art-time-box">
                <span>November 30, 2026</span>
                <span className="fn-art-time-dot">·</span>
                <span>4 min read</span>
              </div>
            </div>
          </div>
        </header>

        {/* ── READING LAYOUT ── */}
        <div className="fn-art-reading-container">
          {/* Hero Image */}
          <div className="fn-art-hero-img-new" style={{ marginBottom: "6px" }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/puerto-rico-plea-clemency.jpg"
              alt="How the Puerto Rico case reached a misdemeanor plea and a bid for clemency"
            />
          </div>
          <div className="fn-art-caption-new" style={{ marginBottom: "14px" }}>
            <span>How the Puerto Rico case reached a misdemeanor plea and a bid for clemency</span>
          </div>

          {/* ── ARTICLE BODY ── */}
          <div
            className="fn-art-body-text"
            style={{
              fontFamily: "var(--font-roboto-slab), 'Roboto Slab', Georgia, serif",
              fontSize: "15.5px",
              lineHeight: "1.55",
              color: "#27272a",
            }}
          >
            <p className="fn-art-paragraph" style={bodyStyle}>
              Sources connected to the case describe a meeting at the <strong style={{ color: "#111827" }}>Department of Justice</strong> in Washington where attorneys for banker <strong style={{ color: "#111827" }}>Julio Herrera Velutini</strong> and former Puerto Rico Governor <strong style={{ color: "#111827" }}>Wanda Vázquez Garced</strong> presented details and inconsistencies to senior prosecution officials. According to those sources, it became clear at the meeting that the charges should be withdrawn. They said the local U.S. attorney in Puerto Rico, <strong style={{ color: "#111827" }}>Stephen Muldrow</strong>, was the only official who could formally withdraw them before the judge.
            </p>

            <p className="fn-art-paragraph" style={bodyStyle}>
              Muldrow is said to have opposed withdrawal because he feared the repercussions in Puerto Rico. The same sources say he sought help from Attorney General <strong style={{ color: "#111827" }}>Pam Bondi</strong>, whom they describe as a personal friend of his. Bondi reportedly asked the parties to seek an agreement.
            </p>

            <p className="fn-art-paragraph" style={bodyStyle}>
              Those discussions reportedly produced an option for the defendants to accept responsibility for a <strong style={{ color: "#991b1b" }}>misdemeanor charge</strong> of an improper political contribution under <strong style={{ color: "#991b1b" }}>52 U.S.C. § 30121</strong>. The charge referred to an express or implied promise of support that was never finalized.
            </p>

            <p className="fn-art-paragraph" style={bodyStyle}>
              <strong style={{ color: "#111827" }}>Rossini</strong>, the third defendant, tied the request for clemency to the risk of jail. “Why was it so important for us to obtain a <strong style={{ color: "#991b1b" }}>presidential pardon</strong>? Because the Department of Justice and the judge wanted to put us in jail for a misdemeanor to which, in good faith and with no other option, we pleaded guilty,” he said. “We did not commit that offense, but we pleaded guilty in good faith. However, it became clear that this was not enough for them.”
            </p>

            <p className="fn-art-paragraph" style={bodyStyle}>
              In <strong style={{ color: "#991b1b" }}>mid-2025</strong>, the defendants’ attorneys approached the Department of Justice to raise what they said were irregularities in the case. The department referred them to the <strong style={{ color: "#111827" }}>White House Counsel</strong>, where they had to explain the proceedings and the alleged irregularities in full detail with a view to a possible presidential pardon.
            </p>

            <p className="fn-art-paragraph" style={{ ...bodyStyle, marginBottom: "24px" }}>
              <strong style={{ color: "#111827" }}>President Donald Trump</strong> granted pardons to all three defendants in <strong style={{ color: "#991b1b" }}>January 2026</strong>.{" "}
              <a
                href="https://www.justice.gov/pardon/clemency-grants-president-donald-j-trump-2025-present"
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: "#1d4ed8", textDecoration: "underline", textUnderlineOffset: "3px" }}
              >
                Presidential decision
              </a>
            </p>

            {/* ── SOURCES BLOCK ── */}
            <section
              style={{
                marginTop: "36px",
                marginBottom: "32px",
                padding: "24px 26px",
                backgroundColor: "#fafaf9",
                borderTop: "2px solid #18181b",
                borderBottom: "1px solid #d4d4d8",
                fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  fontSize: "11.5px",
                  fontWeight: 800,
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  color: "#18181b",
                  marginBottom: "14px",
                  paddingBottom: "10px",
                  borderBottom: "1px solid #e4e4e7",
                }}
              >
                <span style={{ width: "6px", height: "6px", backgroundColor: "#b91c1c", display: "inline-block" }} />
                <span>Sources &amp; Official Records</span>
              </div>
              <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                <li style={{ padding: "9px 0" }}>
                  <a
                    href="https://www.justice.gov/pardon/clemency-grants-president-donald-j-trump-2025-present"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: "flex",
                      alignItems: "baseline",
                      gap: "10px",
                      textDecoration: "none",
                      color: "#18181b",
                      fontSize: "13.5px",
                      lineHeight: "1.5",
                      fontWeight: 500,
                    }}
                  >
                    <span style={{ color: "#b91c1c", fontSize: "10px", flexShrink: 0 }}>■</span>
                    <span style={{ textDecoration: "underline", textUnderlineOffset: "3px" }}>
                      Office of the Pardon Attorney | Clemency Grants by President Donald J. Trump (2025-Present)
                    </span>
                    <span style={{ fontSize: "11.5px", color: "#71717a" }}>↗</span>
                  </a>
                </li>
              </ul>
            </section>

            {/* End ornament */}
            <div className="fn-art-end-mark">
              <span className="fn-art-end-rule" />
              <span className="fn-art-end-dot" />
              <span className="fn-art-end-rule" />
            </div>
          </div>

          {/* ── COMMENT FORM ── */}
          <section className="fn-art-comments-section">
            <div className="fn-art-form-card">
              <h4 className="fn-art-form-title">Leave a Comment</h4>
              <p className="fn-art-form-subtitle">Your email address will not be published. Required fields are marked *</p>
              <form action="#" method="POST" onSubmit={(e) => e.preventDefault()}>
                <div className="fn-art-form-grid">
                  <div className="fn-art-input-group">
                    <label htmlFor="pr-plea-name">Full Name *</label>
                    <input type="text" id="pr-plea-name" required placeholder="e.g. Sarah Connor" className="fn-art-input-field" />
                  </div>
                  <div className="fn-art-input-group">
                    <label htmlFor="pr-plea-email">Email Address *</label>
                    <input type="email" id="pr-plea-email" required placeholder="e.g. sarah@example.com" className="fn-art-input-field" />
                  </div>
                </div>
                <div className="fn-art-input-group" style={{ marginTop: "12px" }}>
                  <label htmlFor="pr-plea-message">Comment *</label>
                  <textarea id="pr-plea-message" required placeholder="Share your thoughts on this story..." className="fn-art-textarea-field" />
                </div>
                <button type="submit" className="fn-art-submit-btn">Post Comment</button>
              </form>
            </div>
          </section>
        </div>

        {/* ── MORE IN PUERTO RICO ── */}
        <div className="fn-art-more-section-new mt-8">
          <div className="fn-art-more-header-new">
            <h3 className="fn-art-more-title-new">MORE IN PUERTO RICO</h3>
            <Link href="/puertorico" className="fn-art-breadcrumbs" style={{ margin: 0, color: "var(--red)" }}>
              View All →
            </Link>
          </div>
          <div className="fn-art-more-grid-new grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {puertoricoData
              .filter((a) => a.slug !== slug)
              .slice(0, 4)
              .map((rel, idx) => (
                <div key={idx} className="fn-art-more-card-new">
                  <Link href={`/puertorico/${rel.slug}`} className="fn-art-more-img-new">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={rel.image} alt={rel.title} className="w-full h-48 object-cover rounded" />
                  </Link>
                  <Link href={`/puertorico/${rel.slug}`}>
                    <h4 className="fn-art-more-card-title">{rel.title}</h4>
                  </Link>
                  <div className="fn-art-more-card-meta">
                    <span>By {rel.author?.name || "Staff Writer"}</span> · <span>{rel.date}</span>
                  </div>
                </div>
              ))}
          </div>
        </div>
      </div>
    </main>

    <Footer />
  </div>
);

export default PuertoRicoPleaClemencyArticle;
