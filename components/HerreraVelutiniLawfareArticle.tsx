"use client";

import React from 'react';
import Header from './Header';
import Link from 'next/link';
import Footer from './Footer';
import puertoricoData from '@/public/data/puertorico.json';

const category = "puerto rico";
const slug = "when-process-becomes-punishment-lawfare-argument-herrera-velutini-case";

const bodyStyle: React.CSSProperties = {
  marginBottom: "16px",
  color: "#27272a",
  fontFamily: "var(--font-roboto-slab), 'Roboto Slab', Georgia, serif",
  fontSize: "15.5px",
  lineHeight: "1.55",
};

const linkStyle: React.CSSProperties = {
  color: "#1d4ed8",
  textDecoration: "underline",
  textUnderlineOffset: "3px",
};

const SectionHeading: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <h2
    style={{
      fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif",
      fontSize: "1.18rem",
      fontWeight: 800,
      letterSpacing: "-0.01em",
      color: "#111827",
      marginTop: "30px",
      marginBottom: "14px",
      paddingBottom: "8px",
      borderBottom: "1px solid #e4e4e7",
      display: "flex",
      alignItems: "center",
      gap: "10px",
    }}
  >
    <span
      aria-hidden="true"
      style={{
        width: "7px",
        height: "7px",
        backgroundColor: "#991b1b",
        transform: "rotate(45deg)",
        display: "inline-block",
        flexShrink: 0,
      }}
    />
    <span>{children}</span>
  </h2>
);

const HerreraVelutiniLawfareArticle: React.FC = () => (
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
            When the Process Becomes the Punishment: The Lawfare Argument in the Herrera Velutini Case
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
            Three years of litigation, disputed evidence and lasting personal harm give the defense’s political-prosecution argument its force. The pardons must be considered against the entire course of the case.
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
                <span>December 1, 2026</span>
                <span className="fn-art-time-dot">·</span>
                <span>9 min read</span>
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
              src="/images/julio-herrera-velutini-lawfare-case.jpg"
              alt="When the Process Becomes the Punishment: The Lawfare Argument in the Herrera Velutini Case"
            />
          </div>
          <div className="fn-art-caption-new" style={{ marginBottom: "14px" }}>
            <span>When the Process Becomes the Punishment: The Lawfare Argument in the Herrera Velutini Case</span>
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
              Three years of litigation can impose a punishment of their own. Public ridicule, professional exclusion and personal threats do not wait for a verdict. Those consequences sit at the center of the <strong style={{ color: "#991b1b" }}>lawfare argument</strong> advanced around the prosecution of former Puerto Rico Governor <strong style={{ color: "#111827" }}>Wanda Vázquez Garced</strong>, Italian-Venezuelan banker <strong style={{ color: "#111827" }}>Julio Herrera Velutini</strong> and former FBI agent <strong style={{ color: "#111827" }}>Mark Rossini</strong>.
            </p>

            <p className="fn-art-paragraph" style={bodyStyle}>
              The case-file account describes suffering generated by the Government’s press conference and an indictment that, it says, collapsed under scrutiny. Its accusation is stark: “The prosecutors could only acknowledge that they took the risk of bringing charges despite knowing that they did not have compelling evidence.” That criticism matters to the assessment of the subsequent pardons.
            </p>

            <p className="fn-art-paragraph" style={bodyStyle}>
              The lawfare argument draws its force from the whole sequence: the speed of the investigation’s opening, the disputed evidence, the prolonged proceedings and the damage sustained before the case ended. On that reading, <strong style={{ color: "#111827" }}>presidential clemency</strong> was an institutional correction to a process that had already exacted a heavy cost.
            </p>

            <SectionHeading>How the allegation became a public burden</SectionHeading>

            <p className="fn-art-paragraph" style={bodyStyle}>
              The Department of Justice announced the federal indictment in <strong style={{ color: "#991b1b" }}>August 2022</strong>. Prosecutors alleged that Herrera Velutini offered campaign support to Vázquez in exchange for favorable treatment of Bancrédito International Bank &amp; Trust Corporation, supervised by Puerto Rico’s Office of the Commissioner of Financial Institutions, or <strong style={{ color: "#111827" }}>OCIF</strong>. Rossini, a former adviser to the banker, was also charged. The defendants rejected the alleged exchange of favors.
            </p>

            <p className="fn-art-paragraph" style={bodyStyle}>
              The prosecution linked the replacement of Commissioner George Joyner by someone previously connected to the bank to that supposed bargain. Vázquez’s attorneys{" "}
              <a
                href="https://www.scribd.com/document/900828014/Mocion-informativa-para-aclarar-el-expediente-respecto-a-las-negociaciones-de-acuerdo-de-culpabilidad?utm_source="
                target="_blank"
                rel="noopener noreferrer"
                style={linkStyle}
              >
                challenged its chronology in a motion
              </a>
              : the replacement decision, they said, had been made in <strong style={{ color: "#991b1b" }}>November 2019</strong> for an administrative reorganization, before the contacts prosecutors identified as the agreement’s origin. A decision that preceded those contacts challenged a fundamental step in the prosecution’s account.
            </p>

            <p className="fn-art-paragraph" style={bodyStyle}>
              Rossini also described a banker seeking fair, professional scrutiny. He said Herrera Velutini spent hundreds of thousands, if not millions of dollars, on respected external auditors that found the bank operating properly, while OCIF continued repetitive questioning and audits. Rossini’s claim is that the regulator’s treatment was unfair despite that outside work.
            </p>

            <p className="fn-art-paragraph" style={bodyStyle}>
              The evidentiary disputes continued for more than three years through motions and hearings. Rossini’s lawyers said prosecutors failed to provide metadata essential to processing the evidence efficiently. The case-file passage describes Vázquez’s public ridicule, professional ostracism and personal threats as three years of unjustified suffering. Those asserted consequences are central to the argument that the process itself became punitive.
            </p>

            <SectionHeading>The political chronology behind the lawfare argument</SectionHeading>

            <p className="fn-art-paragraph" style={bodyStyle}>
              Rossini says discovery showed that the FBI in Puerto Rico opened the investigation <strong style={{ color: "#991b1b" }}>ten days</strong> after Vázquez publicly endorsed Donald Trump’s presidential candidacy in 2020. Timing alone does not settle motive. Alongside the challenged chronology and evidentiary complaints, however, his account demands an explanation of why the investigation began when it did.
            </p>

            <p className="fn-art-paragraph" style={bodyStyle}>
              <a
                href="https://www.foxnews.com/politics/trump-pardon-former-puerto-rico-governor-her-co-defendants-white-house-official-says"
                target="_blank"
                rel="noopener noreferrer"
                style={linkStyle}
              >
                A White House source told Fox News
              </a>
              : “The documents show that the case was politically motivated.” The administration’s position rested on motivation and proportionality. Several American media reports also described missing elements of a corruption case, including a clear quid pro quo the prosecution could not demonstrate. The argument for clemency therefore addressed the character and consequences of the prosecution.
            </p>

            <SectionHeading>A guilty plea did not end the defendants’ objections</SectionHeading>

            <p className="fn-art-paragraph" style={bodyStyle}>
              Sources connected to the case describe a Washington Justice Department meeting where attorneys for the banker and former governor presented inconsistencies to senior prosecutors. In their account, withdrawal became necessary, but only local U.S. Attorney <strong style={{ color: "#111827" }}>Stephen Muldrow</strong> could formally withdraw before the judge. He reportedly resisted withdrawal because he feared repercussions in Puerto Rico and sought help from Attorney General <strong style={{ color: "#111827" }}>Pam Bondi</strong>, a personal friend. She reportedly asked the parties to seek an agreement.
            </p>

            <p className="fn-art-paragraph" style={bodyStyle}>
              The resulting option, those sources say, was a <strong style={{ color: "#991b1b" }}>misdemeanor</strong> concerning an improper political contribution under <strong style={{ color: "#991b1b" }}>52 U.S.C. § 30121</strong>: an express or implied promise of support never finalized. The defendants pleaded guilty. Rossini says they did so in good faith, with no other option, while denying the offense. He maintains that the Justice Department and judge wanted imprisonment for that misdemeanor, explaining the continued pursuit of a pardon.
            </p>

            <p className="fn-art-paragraph" style={bodyStyle}>
              In <strong style={{ color: "#991b1b" }}>mid-2025</strong>, defense attorneys raised irregularities with the Justice Department, which referred them to the White House Counsel for a detailed presentation. The White House review also involved the Chief of Staff and the President, who had the final say.
            </p>

            <p className="fn-art-paragraph" style={bodyStyle}>
              Family-connected sources say they expected an answer in December 2025, but Trump was occupied with the Venezuela military operation planned for year-end and ultimately carried out on January 3, 2026. They said they were awaiting late-January sentencing when they learned of clemency.
            </p>

            <p className="fn-art-paragraph" style={bodyStyle}>
              <a
                href="https://www.justice.gov/pardon/clemency-grants-president-donald-j-trump-2025-present"
                target="_blank"
                rel="noopener noreferrer"
                style={linkStyle}
              >
                Trump granted pardons on January 15, 2026
              </a>
              . According to <em>Primera Hora</em>, Judge Silvia Carreño Call said they covered the original case rather than the campaign-finance misdemeanor. Trump signed a second pardon for each defendant on <strong style={{ color: "#991b1b" }}>January 20</strong>. The defendants considered that additional step unnecessary because the misdemeanor arose from the original proceedings.
            </p>

            <p className="fn-art-paragraph" style={bodyStyle}>
              Defense attorney <strong style={{ color: "#111827" }}>William J. Stellmach</strong> maintained that the pardon nullified the guilty plea and required dismissal of the earlier unproven charges, already scheduled for dismissal. In his account of its legal effect, the case disappeared and the recipient was considered not to have committed an offense. <strong style={{ color: "#111827" }}>Lily Ann Sánchez</strong>, another attorney for Herrera Velutini, said the full and unconditional pardon closed the case and that the entire process was documented in counsel’s files.
            </p>

            <SectionHeading>The punishment of suspicion after the pardons</SectionHeading>

            <p className="fn-art-paragraph" style={bodyStyle}>
              In October, <em>The Washington Post</em> examined White House ballroom donations, including a $2.5 million pledge from Herrera Velutini’s daughter, alongside her earlier political contributions and her father’s subsequent pardon. The reporting examined possible conflicts without establishing that donations determined the benefits. That unresolved connection cannot carry the weight of a demonstrated exchange.
            </p>

            <p className="fn-art-paragraph" style={bodyStyle}>
              <em>The New York Times</em> examined an agreement between Trump’s former attorney <strong style={{ color: "#111827" }}>Alina Habba Mildon</strong> and Concord Partners, established by the banker’s daughter. The contract exceeded $50 million over a planned four years, with $10 million annually plus other compensation. The newspaper said hiring was finalized during Habba’s Justice Department service; work began January 1, 2026, two weeks before the pardon. That chronology did not establish clemency negotiations.
            </p>

            <p className="fn-art-paragraph" style={bodyStyle}>
              Habba denied being paid to secure a pardon or meeting White House or Justice Department officials about it, and said her employment was disclosed and reviewed. Trump criticized excessive remuneration, rather than a supposed pardon role. Concord’s November 4, 2026 letter terminated the contract for failure to fulfill obligations; the Times reported it on November 10.
            </p>

            <p className="fn-art-paragraph" style={bodyStyle}>
              Rossini says the Times mixed separate issues and encouraged condemnation before wrongdoing had been proven, recalling Puerto Rico. He also believes the coverage sought to hurt Republicans in the midterms; that remains his political assessment. Sánchez accuses media reports of tarnishing the pardon without evidence.
            </p>

            <p className="fn-art-paragraph" style={{ ...bodyStyle, marginBottom: "24px" }}>
              Rossini’s deepest objection is to what he sees as a reversal of the burden of proof: he believes a Puerto Rico trial would have required the defendants to prove innocence beyond a reasonable doubt, instead of requiring the Government to prove guilt to that standard. His conclusion gives the lawfare argument its defining line: <strong style={{ color: "#111827" }}>“So it was never about justice. It was all politics, to the bitter end.”</strong> The prolonged harm he describes is why that argument must be assessed across the entire prosecution, rather than reduced to suspicion about its ending.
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
                {[
                  {
                    title: "Clarifying Plea Negotiations in Vázquez Case (Motion Filing)",
                    url: "https://www.scribd.com/document/900828014/Mocion-informativa-para-aclarar-el-expediente-respecto-a-las-negociaciones-de-acuerdo-de-culpabilidad?utm_source=",
                  },
                  {
                    title: "Trump to pardon former Puerto Rico Governor Wanda Vázquez Garced — Fox News",
                    url: "https://www.foxnews.com/politics/trump-pardon-former-puerto-rico-governor-her-co-defendants-white-house-official-says",
                  },
                  {
                    title: "Office of the Pardon Attorney | Clemency Grants by President Donald J. Trump (2025-Present)",
                    url: "https://www.justice.gov/pardon/clemency-grants-president-donald-j-trump-2025-present",
                  },
                ].map((src, idx, arr) => (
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
                    <label htmlFor="hv-lawfare-name">Full Name *</label>
                    <input type="text" id="hv-lawfare-name" required placeholder="e.g. Sarah Connor" className="fn-art-input-field" />
                  </div>
                  <div className="fn-art-input-group">
                    <label htmlFor="hv-lawfare-email">Email Address *</label>
                    <input type="email" id="hv-lawfare-email" required placeholder="e.g. sarah@example.com" className="fn-art-input-field" />
                  </div>
                </div>
                <div className="fn-art-input-group" style={{ marginTop: "12px" }}>
                  <label htmlFor="hv-lawfare-message">Comment *</label>
                  <textarea id="hv-lawfare-message" required placeholder="Share your thoughts on this story..." className="fn-art-textarea-field" />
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

export default HerreraVelutiniLawfareArticle;
