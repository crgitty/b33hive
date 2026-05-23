// artboards.jsx — one component per wizard step.
// Each is rendered inside a DCArtboard at 1440 x 920.

const AB_W = 1440;
const AB_H = 920;

// ── 01 — WELCOME ────────────────────────────────────────────────
function ArtWelcome({ client }) {
  return (
    <WizardFrame
      stepKey="welcome"
      client={client}
      mainEyebrow={`A note from Conrad · Park City, MT`}
      mainTitle={`Welcome, ${client.firstName}.<em>Let's Build Sterling's Engine.</em>`}
      mainSub={`This is the only form you'll fill out. 25 minutes, mostly check-boxes and uploads. By the end we'll have everything we need to run our 90-minute kickoff next week — no follow-ups, no scope-creep emails, no surprises in week three.`}
      footerLeft={<><span style={{ color: "var(--fg-muted)" }}>No timer. Save and leave any time.</span></>}
      footerRight={
        <>
          <button className="btn-text">Watch 90-sec Walkthrough →</button>
          <button className="btn-primary">Begin Onboarding →</button>
        </>
      }
    >
      <div className="ob-section-label">
        <span>The Deal On Paper</span>
        <span className="count">SIGNED 04/12</span>
      </div>
      <div className="ob-card-grid cols-3" style={{ marginBottom: 32 }}>
        <div className="ob-card">
          <div className="ob-card-num">01 — TERM</div>
          <div className="ob-card-title">6-Month<br/>Sprint</div>
          <div className="ob-card-body">Apr 22 → Oct 22. Built around your Q3 raise close + Q4 LP letter.</div>
        </div>
        <div className="ob-card">
          <div className="ob-card-num">02 — STACK</div>
          <div className="ob-card-title">3 of 5<br/>Pillars</div>
          <div className="ob-card-body">Strategy · Production · Marketing. Content + Consulting available as add-ons.</div>
        </div>
        <div className="ob-card">
          <div className="ob-card-num">03 — INVEST</div>
          <div className="ob-card-title">$148K<br/>Total</div>
          <div className="ob-card-body">$24K base monthly + production budget. Net-30. Auto-invoiced the 1st.</div>
        </div>
      </div>

      <div className="ob-section-label">
        <span>What We Lifted From Our Discovery Call</span>
      </div>
      <div style={{
        border: "1px solid var(--border)",
        padding: "26px 28px",
        background: "rgba(212,175,55,0.025)",
        borderLeft: "2px solid var(--yellow)",
      }}>
        <p style={{ fontSize: 15, color: "var(--fg)", lineHeight: 1.7, marginBottom: 14, fontStyle: "italic" }}>
          “We've outgrown the boutique-firm look. Our LPs are family offices and endowments now — they need to see a real operating company, not a deck. Sterling needs to look like the $1.2B platform it actually is.”
        </p>
        <div style={{ fontSize: 11, letterSpacing: "0.18em", textTransform: "uppercase", color: "var(--fg-muted-2)" }}>
          — Sarah Vance · 03/28 discovery call · 47 min
        </div>
      </div>
    </WizardFrame>
  );
}

// ── 02 — SCOPE / PILLARS ────────────────────────────────────────
function ArtScope({ client }) {
  const pillars = [
    { num: "01", name: "Strategy",   sub: "Brand brief, positioning, narrative architecture",  active: true },
    { num: "02", name: "Production", sub: "Photo, film, post — every frame end-to-end",        active: true },
    { num: "03", name: "Content",    sub: "Editorial system, social, organic reach",           active: false },
    { num: "04", name: "Marketing",  sub: "Paid media, demand, performance dashboards",        active: true },
    { num: "05", name: "Consulting", sub: "Embedded operator for the full engagement",         active: false },
  ];
  return (
    <WizardFrame
      stepKey="scope"
      client={client}
      mainEyebrow="02 · Your Engagement"
      mainTitle={`Three Pillars.<em>One Engine.</em>`}
      mainSub={`This is what you bought. Lock it in or flag anything that looks wrong — Conrad will get a Slack ping the moment you do.`}
      footerRight={
        <>
          <button className="btn-ghost">← Back</button>
          <button className="btn-primary">Looks Right · Continue →</button>
        </>
      }
    >
      <div className="ob-section-label">
        <span>Pillars In Your Stack</span>
        <span className="count">3 / 5 ACTIVE</span>
      </div>
      <div className="ob-pillar-grid" style={{ marginBottom: 36 }}>
        {pillars.map((p) => (
          <div key={p.num} className={`ob-pillar ${p.active ? "is-active is-locked" : ""}`}>
            <div className="ob-pillar-num">{p.num}</div>
            <div className="ob-pillar-name">{p.name}</div>
            <div className="ob-pillar-sub">{p.sub}</div>
            <div className="ob-pillar-check">Locked In</div>
          </div>
        ))}
      </div>

      <div className="ob-section-label">
        <span>The Numbers</span>
      </div>
      <div className="ob-review">
        <div className="ob-review-row">
          <span className="k">Term</span>
          <span className="v">Apr 22, 2026 → Oct 22, 2026 · <em>6 months</em></span>
          <span className="edit">Request Change</span>
        </div>
        <div className="ob-review-row">
          <span className="k">Base Fee</span>
          <span className="v">$24,000 / month · invoiced the 1st · Net-30</span>
          <span className="edit">View MSA</span>
        </div>
        <div className="ob-review-row">
          <span className="k">Production Budget</span>
          <span className="v">$4,000 / month allocated · <em>billable at cost above</em></span>
          <span className="edit">View MSA</span>
        </div>
        <div className="ob-review-row">
          <span className="k">Renewal</span>
          <span className="v">Auto-converts to month-to-month after Oct 22 unless cancelled in writing.</span>
          <span className="edit">View MSA</span>
        </div>
      </div>
    </WizardFrame>
  );
}

// ── 03 — COMPANY PROFILE ────────────────────────────────────────
function ArtCompany({ client, density }) {
  return (
    <WizardFrame
      stepKey="company"
      client={client}
      density={density}
      mainEyebrow="03 · Company Profile"
      mainTitle={`Tell Us<em>The Legal Story.</em>`}
      mainSub={`Boring but mandatory. We'll use this on the MSA addendum, on every invoice, and on every credit line in the work we ship.`}
      footerRight={
        <>
          <button className="btn-ghost">← Back</button>
          <button className="btn-primary">Save · Continue →</button>
        </>
      }
    >
      <div className="ob-form">
        <div className="ob-section-label">
          <span>The Entity</span>
          <span className="count">5 OF 5</span>
        </div>
        <div className="ob-form-row">
          <div className="ob-field">
            <div className="ob-field-label">Legal Name <span className="req">*</span></div>
            <input className="ob-input filled" defaultValue="Sterling Equity Partners, LP" />
          </div>
          <div className="ob-field">
            <div className="ob-field-label">DBA / Marketing Name <span className="opt">If different</span></div>
            <input className="ob-input filled" defaultValue="Sterling Equity" />
          </div>
        </div>
        <div className="ob-form-row thirds">
          <div className="ob-field">
            <div className="ob-field-label">HQ <span className="req">*</span></div>
            <input className="ob-input filled" defaultValue="Salt Lake City, UT" />
          </div>
          <div className="ob-field">
            <div className="ob-field-label">Fiscal Year End</div>
            <input className="ob-input filled" defaultValue="December 31" />
          </div>
          <div className="ob-field">
            <div className="ob-field-label">Industry Code</div>
            <input className="ob-input filled" defaultValue="NAICS 525910 — Private Equity" />
          </div>
        </div>

        <div className="ob-section-label" style={{ marginTop: 18 }}>
          <span>Decision-Makers — Who Owns What</span>
          <span className="count">4 OF 4</span>
        </div>

        <div className="ob-review">
          <div className="ob-review-row">
            <span className="k">Owns Brief</span>
            <span className="v">Sarah Vance · Founder · sarah@sterlingequity.com · <em>final sign-off on creative</em></span>
            <span className="edit">Edit</span>
          </div>
          <div className="ob-review-row">
            <span className="k">Owns Budget</span>
            <span className="v">Marcus Holloway · CFO · marcus@sterlingequity.com · <em>signs invoices Net-30</em></span>
            <span className="edit">Edit</span>
          </div>
          <div className="ob-review-row">
            <span className="k">Day-to-Day</span>
            <span className="v">Priya Desai · Head of IR · priya@sterlingequity.com · <em>your point of contact on Slack</em></span>
            <span className="edit">Edit</span>
          </div>
          <div className="ob-review-row">
            <span className="k">Stakeholders</span>
            <span className="v">+ 3 LP-facing partners on review-only · <em>cc'd on every monthly readout</em></span>
            <span className="edit">+ Add</span>
          </div>
        </div>
      </div>
    </WizardFrame>
  );
}

// ── 04 — BRAND VAULT ────────────────────────────────────────────
function ArtBrand({ client }) {
  return (
    <WizardFrame
      stepKey="brand"
      client={client}
      mainEyebrow="04 · Brand Vault"
      mainTitle={`Drop Everything<em>You've Ever Made.</em>`}
      mainSub={`Logos, fonts, the half-finished rebrand from 2023, the slide template Marcus made in 20 minutes — all of it. We'd rather sift through too much than guess. Nothing here gets shared outside our team.`}
      footerRight={
        <>
          <button className="btn-ghost">← Back</button>
          <button className="btn-primary">5 of 6 Uploaded · Continue →</button>
        </>
      }
    >
      <div className="ob-section-label">
        <span>Required Assets</span>
        <span className="count">5 / 6 RECEIVED</span>
      </div>

      <div className="ob-upload-grid" style={{ marginBottom: 28 }}>
        <div className="ob-upload is-uploaded">
          <div className="ob-upload-num">01 — LOGO</div>
          <div className="ob-upload-title">Wordmark + Lockup</div>
          <div className="ob-upload-sub">Vector preferred. Drop every variant — primary, knockout, monogram.</div>
          <div className="ob-upload-file-list">
            <div className="file"><span className="name">sterling-primary.svg</span><span className="meta">82 KB</span></div>
            <div className="file"><span className="name">sterling-monogram.svg</span><span className="meta">14 KB</span></div>
          </div>
          <div className="ob-upload-zone" style={{ marginTop: 10 }}>+ Add More</div>
        </div>
        <div className="ob-upload is-uploaded">
          <div className="ob-upload-num">02 — TYPE</div>
          <div className="ob-upload-title">Brand Typefaces</div>
          <div className="ob-upload-sub">Licensed font files or a link to your foundry account. Skip if you don't have one yet.</div>
          <div className="ob-upload-file-list">
            <div className="file"><span className="name">SterlingDisplay-Bold.otf</span><span className="meta">328 KB</span></div>
            <div className="file"><span className="name">SterlingText-Regular.otf</span><span className="meta">412 KB</span></div>
          </div>
          <div className="ob-upload-zone" style={{ marginTop: 10 }}>+ Add More</div>
        </div>
        <div className="ob-upload is-uploaded">
          <div className="ob-upload-num">03 — GUIDE</div>
          <div className="ob-upload-title">Brand Guidelines</div>
          <div className="ob-upload-sub">PDF, Notion link, Figma — whatever exists. Even if it's a single page.</div>
          <div className="ob-upload-file-list">
            <div className="file"><span className="name">sterling-brand-v2.pdf</span><span className="meta">4.2 MB</span></div>
          </div>
          <div className="ob-upload-zone" style={{ marginTop: 10 }}>+ Add More</div>
        </div>
        <div className="ob-upload is-uploaded">
          <div className="ob-upload-num">04 — DECK</div>
          <div className="ob-upload-title">LP Pitch Deck</div>
          <div className="ob-upload-sub">Your most recent investor-facing material. The version you actually sent.</div>
          <div className="ob-upload-file-list">
            <div className="file"><span className="name">sterling-fund-iv-deck.pdf</span><span className="meta">18.6 MB</span></div>
          </div>
          <div className="ob-upload-zone" style={{ marginTop: 10 }}>+ Add More</div>
        </div>
        <div className="ob-upload is-uploaded">
          <div className="ob-upload-num">05 — PHOTO</div>
          <div className="ob-upload-title">Existing Library</div>
          <div className="ob-upload-sub">Team headshots, portfolio shots, event photography. Drop a Drive link if it's big.</div>
          <div className="ob-upload-file-list">
            <div className="file"><span className="name">drive.google.com/d/sterling-photo/...</span><span className="meta">LINKED</span></div>
          </div>
          <div className="ob-upload-zone" style={{ marginTop: 10 }}>+ Add More</div>
        </div>
        <div className="ob-upload">
          <div className="ob-upload-num">06 — VOICE</div>
          <div className="ob-upload-title">Tone Reference</div>
          <div className="ob-upload-sub">3 brands you love the way they sound — competitors or not. Just URLs is fine.</div>
          <div className="ob-upload-zone">Drag Files Or Paste 3 URLs</div>
        </div>
      </div>

      <div style={{
        border: "1px solid var(--border)",
        background: "var(--surface)",
        padding: "16px 20px",
        display: "flex", alignItems: "center", justifyContent: "space-between",
      }}>
        <div>
          <div style={{ fontSize: 10, letterSpacing: "0.22em", textTransform: "uppercase", color: "var(--fg-muted-2)", marginBottom: 6 }}>Vault Total</div>
          <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 18, letterSpacing: "0.04em", color: "var(--fg)" }}>6 ASSETS · 23.6 MB · ENCRYPTED AT REST</div>
        </div>
        <div style={{ fontSize: 11, color: "var(--fg-muted)", maxWidth: 280, textAlign: "right", lineHeight: 1.5 }}>
          Stored in your private Drive folder. Conrad + Jules are the only humans with access until kickoff.
        </div>
      </div>
    </WizardFrame>
  );
}

Object.assign(window, { ArtWelcome, ArtScope, ArtCompany, ArtBrand, AB_W, AB_H });
