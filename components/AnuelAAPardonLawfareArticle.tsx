"use client";

import React from "react";
import Header from "./Header";
import Link from "next/link";
import Footer from "./Footer";
import puertoricoData from "@/public/data/puertorico.json";

const category = "puerto rico";
const slug = "anuel-aa-pardon-reopens-debate-lawfare-limits-of-punishment";

const bodyStyle: React.CSSProperties = {
  marginBottom: "18px",
  color: "#27272a",
  fontFamily: "var(--font-roboto-slab), 'Roboto Slab', Georgia, serif",
  fontSize: "15.5px",
  lineHeight: "1.6",
};

const linkStyle: React.CSSProperties = {
  color: "#1d4ed8",
  textDecoration: "underline",
  textUnderlineOffset: "3px",
};

const sources = [
  {
    title: "El Nuevo Día — Donald Trump indulta a Anuel AA",
    url: "https://www.elnuevodia.com/noticias/tribunales/notas/donald-trump-indulta-a-anuel-aa/",
  },
  {
    title: "January 8 Defense Motion (Moción de Wanda Vázquez para eliminar recomendación de cárcel)",
    url: "https://cdn.noticel.com/2026/01/08194533/Mocion-de-Wanda-Vazquez-para-eliminar-recomendacion-de-carcel.pdf",
  },
  {
    title: "Metro Puerto Rico — Tribunal federal rechaza eliminar memorando fiscal en caso de Wanda Vázquez pese a indulto presidencial",
    url: "https://www.metro.pr/noticias/2026/01/18/tribunal-federal-rechaza-eliminar-memorando-fiscal-en-caso-de-wanda-vazquez-pese-a-indulto-presidencial/",
  },
  {
    title: "Government’s Sentencing Memorandum (Docket 13 — USA)",
    url: "https://cdn.noticel.com/2025/10/06142158/Docket-13-Sentencing-Memo-USA.pdf",
  },
  {
    title: "Reuters — Trump to pardon former Puerto Rico governor Vazquez",
    url: "https://www.investing.com/news/politics-news/trump-to-pardon-former-puerto-rico-governor-vazquez-4452496",
  },
  {
    title: "Federalist No. 74 — Library of Congress (Federalist Nos. 71–80)",
    url: "https://guides.loc.gov/federalist-papers/text-71-80",
  },
];

const AnuelAAPardonLawfareArticle: React.FC = () => (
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
            <span className="fn-art-breadcrumb-slug" title={slug}>
              {slug}
            </span>
          </div>

          <span className="fn-art-cat-badge">PUERTO RICO — OPINION &amp; ANALYSIS</span>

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
            Anuel AA’s Pardon Reopens a Debate About Lawfare and the Limits of Punishment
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
            Wanda Vázquez Garced lost her challenge to the government’s sentencing submission. The broader case for
            presidential clemency still deserved consideration.
          </p>

          <div className="fn-art-meta-row">
            <div className="fn-art-author-info">
              <div>
                <div className="fn-art-author-name">Editorial Desk</div>
                <div className="fn-art-author-role">Puerto Rico — Opinion &amp; Analysis</div>
              </div>
            </div>
            <div className="fn-art-meta-details">
              <div className="fn-art-time-box">
                <span>December 9, 2026</span>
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
              src="/images/anuel-aa-pardon-lawfare-limits-of-punishment.png"
              alt="Anuel AA’s Pardon Reopens a Debate About Lawfare and the Limits of Punishment"
            />
          </div>
          <div className="fn-art-caption-new" style={{ marginBottom: "18px" }}>
            <span>Anuel AA’s Pardon Reopens a Debate About Lawfare and the Limits of Punishment</span>
          </div>



          {/* ── ARTICLE BODY ── */}
          <div
            className="fn-art-body-text"
            style={{
              fontFamily: "var(--font-roboto-slab), 'Roboto Slab', Georgia, serif",
              fontSize: "15.5px",
              lineHeight: "1.6",
            }}
          >
            <p className="fn-art-dropcap" style={bodyStyle}>
              Anuel AA’s pardon has renewed discussion of the January clemency granted to Wanda Vázquez Garced and
              Julio Herrera Velutini. One part of that earlier controversy deserves careful attention: Vázquez Garced’s
              effort to limit the government’s sentencing arguments after it agreed to resolve her case through a
              misdemeanor plea. The dispute illustrates why the lawfare debate must address both prosecutorial
              authority and the proportionality of punishment.{" "}
              <a
                href="https://www.elnuevodia.com/noticias/tribunales/notas/donald-trump-indulta-a-anuel-aa/"
                target="_blank"
                rel="noopener noreferrer"
                style={linkStyle}
              >
                El Nuevo Día
              </a>
            </p>

            <p style={bodyStyle}>
              On January 8, 2026, her lawyers asked the court to strike the government’s sentencing memorandum or
              require strict compliance with the plea agreement. They argued that prosecutors had drawn on allegations
              from the original bribery case beyond the terms of the negotiated resolution. The motion set out the
              defense’s position; it did not establish a breach.{" "}
              <a
                href="https://cdn.noticel.com/2026/01/08194533/Mocion-de-Wanda-Vazquez-para-eliminar-recomendacion-de-carcel.pdf"
                target="_blank"
                rel="noopener noreferrer"
                style={linkStyle}
              >
                January 8 defense motion
              </a>
            </p>

            <p style={bodyStyle}>
              The court rejected that position. As Metro reported, Judge Silvia Carreño Coll ruled on January 17 that
              the submission did not violate the agreement and could provide relevant context for sentencing. The ruling
              established that prosecutors had acted within the agreement on this issue.{" "}
              <a
                href="https://www.metro.pr/noticias/2026/01/18/tribunal-federal-rechaza-eliminar-memorando-fiscal-en-caso-de-wanda-vazquez-pese-a-indulto-presidencial/"
                target="_blank"
                rel="noopener noreferrer"
                style={linkStyle}
              >
                Metro’s report on the ruling
              </a>
            </p>

            <p style={bodyStyle}>
              That ruling does not resolve the separate question of whether clemency was warranted. The government had
              recommended 12 months in prison. A president could accept the court’s conclusion about the agreement and
              still decide that incarceration was unwarranted in the circumstances of the case.{" "}
              <a
                href="https://cdn.noticel.com/2025/10/06142158/Docket-13-Sentencing-Memo-USA.pdf"
                target="_blank"
                rel="noopener noreferrer"
                style={linkStyle}
              >
                Government’s sentencing memorandum
              </a>
            </p>

            {/* Inline Editorial Image: Wanda Vázquez Garced */}
            <figure style={{ margin: "26px 0" }}>
              <div className="fn-art-hero-img-new" style={{ marginBottom: "6px" }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/wanda-vazquez-garced-sentencing-motion.jpg"
                  alt="Former Puerto Rico Governor Wanda Vázquez Garced"
                />
              </div>
              <figcaption className="fn-art-caption-new" style={{ marginBottom: 0 }}>
                <span>
                  Former Puerto Rico Governor Wanda Vázquez Garced challenged prosecutors’ sentencing submission under
                  her misdemeanor plea agreement prior to receiving presidential clemency.
                </span>
              </figcaption>
            </figure>

            <p style={bodyStyle}>
              The White House’s assessment of political prosecution was central to that second judgment. Lawfare
              concerns can extend beyond a particular motion or procedural dispute to the cumulative use of criminal
              proceedings in a political setting. Here, the substantial narrowing of the case and the administration’s
              stated concern supported ending federal punishment.{" "}
              <a
                href="https://www.investing.com/news/politics-news/trump-to-pardon-former-puerto-rico-governor-vazquez-4452496"
                target="_blank"
                rel="noopener noreferrer"
                style={linkStyle}
              >
                Reuters
              </a>
            </p>

            <p style={bodyStyle}>
              Presidential clemency has a place in precisely such judgments about justice and restraint. In Federalist
              No. 74, Alexander Hamilton defended access to mercy against the severity of criminal law. The argument
              remains relevant when a prosecution has generated a serious dispute about political persecution.{" "}
              <a
                href="https://guides.loc.gov/federalist-papers/text-71-80"
                target="_blank"
                rel="noopener noreferrer"
                style={linkStyle}
              >
                Federalist No. 74, Library of Congress
              </a>
            </p>

            <p style={bodyStyle}>
              The pardon was justified as an exercise of that judgment. A court could permit the sentencing
              submission, and a president could decide that federal punishment should end. Clemency offered mercy in a
              case the White House viewed as political prosecution, without requiring the president to establish a
              breach of the plea agreement.
            </p>

            {/* ── SOURCES & OFFICIAL RECORDS ── */}
            <section
              aria-label="Sources and Official Records"
              style={{
                marginTop: "36px",
                marginBottom: "28px",
                padding: "20px 22px",
                backgroundColor: "#fafafa",
                border: "1px solid #e4e4e7",
                borderTop: "3px solid #18181b",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  fontSize: "12px",
                  fontWeight: 700,
                  letterSpacing: "0.08em",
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
                {sources.map((src, idx, arr) => (
                  <li
                    key={idx}
                    style={{
                      borderBottom: idx < arr.length - 1 ? "1px solid #ececee" : "none",
                      padding: "9px 0",
                    }}
                  >
                    <a
                      href={src.url}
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
                      <span style={{ textDecoration: "underline", textUnderlineOffset: "3px" }}>{src.title}</span>
                      <span style={{ fontSize: "11.5px", color: "#71717a" }}>↗</span>
                    </a>
                  </li>
                ))}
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
                    <label htmlFor="anuel-pardon-name">Full Name *</label>
                    <input type="text" id="anuel-pardon-name" required placeholder="e.g. Sarah Connor" className="fn-art-input-field" />
                  </div>
                  <div className="fn-art-input-group">
                    <label htmlFor="anuel-pardon-email">Email Address *</label>
                    <input type="email" id="anuel-pardon-email" required placeholder="e.g. sarah@example.com" className="fn-art-input-field" />
                  </div>
                </div>
                <div className="fn-art-input-group" style={{ marginTop: "12px" }}>
                  <label htmlFor="anuel-pardon-message">Comment *</label>
                  <textarea id="anuel-pardon-message" required placeholder="Share your thoughts on this story..." className="fn-art-textarea-field" />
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

export default AnuelAAPardonLawfareArticle;
