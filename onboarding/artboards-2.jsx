// artboards-2.jsx — steps 05–09

// ── 05 — GOALS + METRICS ────────────────────────────────────────
function ArtGoals({ client }) {
  return (
    <WizardFrame
      stepKey="goals"
      client={client}
      mainEyebrow="05 · Goals + Metrics"
      mainTitle={`Define<em>What \u201CWon\u201D Looks Like.</em>`}
      mainSub={`We measure the same numbers you do. Tell us the three that matter most and what threshold counts as success at month six. Everything we ship rolls up to these.`}
      footerRight={
        <>
          <button className="btn-ghost">← Back</button>
          <button className="btn-primary">Lock Goals · Continue →</button>
        </>
      }
    >
      <div className="ob-section-label">
        <span>The Three Numbers · Month 6 Targets</span>
        <span className="count">3 OF 3</span>
      </div>

      <div className="ob-kpi-grid" style={{ marginBottom: 28 }}>
        <div className="ob-kpi">
          <div className="ob-kpi-num">$400M+</div>
          <div className="ob-kpi-label">Fund IV Soft Commits</div>
          <div className="ob-kpi-sub">From the family-office / endowment tier we built this engine to reach. Source: HubSpot pipeline stage 3+.</div>
        </div>
        <div className="ob-kpi">
          <div className="ob-kpi-num">3×</div>
          <div className="ob-kpi-label">Inbound LP Calls</div>
          <div className="ob-kpi-sub">Vs. trailing 6-month baseline of 4 / month. Tracked in Calendly + manual log from Priya.</div>
        </div>
        <div className="ob-kpi">
          <div className="ob-kpi-num">100%</div>
          <div className="ob-kpi-label">Re-Up Rate · Cohort A LPs</div>
          <div className="ob-kpi-sub">Of the 14 LPs in Fund III. Defined as soft-commit on Fund IV at or above prior allocation.</div>
        </div>
      </div>

      <div className="ob-section-label">
        <span>The Story Behind The Numbers</span>
      </div>

      <div className="ob-form">
        <div className="ob-field">
          <div className="ob-field-label">What changes for Sterling if we hit all three? <span className="req">*</span></div>
          <textarea className="ob-textarea filled" defaultValue={`Fund IV closes at the high end of the target, which puts us in the institutional bracket on the next raise. It also gives the firm enough operating leverage to hire a real comms head — which means we stop being the bottleneck on every LP letter and start being able to compete with the big platforms on speed.`}></textarea>
        </div>
        <div className="ob-field">
          <div className="ob-field-label">What does failure look like? <span className="opt">Honest answer</span></div>
          <textarea className="ob-textarea filled" defaultValue={`We close Fund IV at the same size as Fund III. Not a disaster — but we're spending $148K to repeat the past instead of step-change. If by month four we're still landing only family-office calls inside our existing network, we should escalate, not optimize.`}></textarea>
        </div>
        <div className="ob-form-row">
          <div className="ob-field">
            <div className="ob-field-label">Reporting Cadence</div>
            <select className="ob-select filled" defaultValue="biweekly">
              <option value="weekly">Weekly · Friday EOD</option>
              <option value="biweekly">Biweekly · Friday EOD</option>
              <option value="monthly">Monthly · 1st of month</option>
            </select>
          </div>
          <div className="ob-field">
            <div className="ob-field-label">Format</div>
            <select className="ob-select filled" defaultValue="loom">
              <option value="loom">Loom + Notion dashboard</option>
              <option value="deck">Live deck review on Zoom</option>
              <option value="slack">Slack thread + dashboard link</option>
            </select>
          </div>
        </div>
      </div>
    </WizardFrame>
  );
}

// ── 06 — AUDIENCE + MARKET ──────────────────────────────────────
function ArtAudience({ client }) {
  return (
    <WizardFrame
      stepKey="audience"
      client={client}
      mainEyebrow="06 · Audience + Market"
      mainTitle={`Who Are We<em>Actually Talking To?</em>`}
      mainSub={`Most agencies ask for "ICP" and accept "everyone." We need names of three real human archetypes and three real companies you're benchmarking against. Specificity buys us a media plan that converts.`}
      footerRight={
        <>
          <button className="btn-ghost">← Back</button>
          <button className="btn-primary">Continue →</button>
        </>
      }
    >
      <div className="ob-section-label">
        <span>Primary Audience Segments</span>
        <span className="count">2 OF 3 DEFINED</span>
      </div>

      <div className="ob-segment-grid" style={{ marginBottom: 28 }}>
        <div className="ob-segment">
          <div className="ob-segment-num">A — 60% of Effort</div>
          <div className="ob-segment-title">The Family Office Allocator</div>
          <div className="ob-segment-detail">Mid-tier, $500M–$3B AUM. Newer to PE. Allocates to 4–6 GPs per cycle. Wants institutional-grade reporting but writes $5–25M checks personally.</div>
          <div className="ob-segment-tags">
            <span className="ob-tag">$5M–$25M Tickets</span>
            <span className="ob-tag">Multi-Gen Wealth</span>
            <span className="ob-tag">Reads Capital Allocators</span>
            <span className="ob-tag">LinkedIn-Native</span>
          </div>
        </div>
        <div className="ob-segment">
          <div className="ob-segment-num">B — 30% of Effort</div>
          <div className="ob-segment-title">The Endowment Director</div>
          <div className="ob-segment-detail">Mid-sized university or foundation, $100M–$1B AUM. Conservative allocator. Will not write a first check without a personal intro from another LP they trust.</div>
          <div className="ob-segment-tags">
            <span className="ob-tag">$10M–$50M Tickets</span>
            <span className="ob-tag">Referral-Only</span>
            <span className="ob-tag">Diligence-Heavy</span>
            <span className="ob-tag">Print Still Works</span>
          </div>
        </div>
      </div>

      <button className="btn-ghost" style={{ marginBottom: 36 }}>+ Add Segment C · Optional</button>

      <div className="ob-section-label">
        <span>Competitive Set · Who We're Measured Against</span>
        <span className="count">3 OF 3</span>
      </div>

      <div className="ob-review">
        <div className="ob-review-row">
          <span className="k">Direct Comp</span>
          <span className="v">Greycroft Lower-Mid · <em>they sound like the institutional version of us</em> — too corporate</span>
          <span className="edit">Edit</span>
        </div>
        <div className="ob-review-row">
          <span className="k">Direct Comp</span>
          <span className="v">Carrick Capital Partners · <em>where we want to be in two funds</em> — content + cadence</span>
          <span className="edit">Edit</span>
        </div>
        <div className="ob-review-row">
          <span className="k">Aspirational</span>
          <span className="v">Founders Fund (the writing, not the brand) · <em>the conviction-first tone we want</em></span>
          <span className="edit">Edit</span>
        </div>
      </div>
    </WizardFrame>
  );
}

// ── 07 — TOOLS + ACCESS ─────────────────────────────────────────
function ArtTools({ client }) {
  const tools = [
    { name: "Slack",        sub: "Shared channel: #b33hive-sterling · Conrad + Jules + Mira invited",       connected: true,  glyph: "#" },
    { name: "Google Drive", sub: "Private folder · 4 sub-folders auto-provisioned · read+write for B33HIVE", connected: true,  glyph: "G" },
    { name: "Figma",        sub: "Brand-system file shared as Viewer · upgraded to Editor on kickoff",       connected: true,  glyph: "F" },
    { name: "Calendly",     sub: "Sarah + Marcus + Priya OAuth'd · we can self-book inside booked windows",  connected: false, glyph: "C" },
    { name: "HubSpot",      sub: "Read-only on Companies + Deals · weekly sync feeds the dashboard",         connected: false, glyph: "H" },
    { name: "1Password",    sub: "B33HIVE team added to Sterling-Comms vault · for brand assets only",       connected: true,  glyph: "1" },
  ];
  return (
    <WizardFrame
      stepKey="tools"
      client={client}
      mainEyebrow="07 · Tools + Access"
      mainTitle={`Wire The<em>Operating Surfaces.</em>`}
      mainSub={`Three of six already provisioned. The rest take 30 seconds each. If your IT team needs to be in the loop, hit "Send to IT" and we'll handle it from our side.`}
      footerRight={
        <>
          <button className="btn-ghost">← Back</button>
          <button className="btn-primary">4 of 6 Connected · Continue →</button>
        </>
      }
    >
      <div className="ob-section-label">
        <span>Integrations</span>
        <span className="count">4 / 6 CONNECTED</span>
      </div>

      <div className="ob-tool-grid" style={{ marginBottom: 28 }}>
        {tools.map((t) => (
          <div key={t.name} className={`ob-tool ${t.connected ? "is-connected" : ""}`}>
            <div className="ob-tool-mark">{t.glyph}</div>
            <div>
              <div className="ob-tool-name">{t.name}</div>
              <div className="ob-tool-sub">{t.sub}</div>
            </div>
            <button className="ob-tool-btn">
              {t.connected ? "✓ Connected" : "Connect →"}
            </button>
          </div>
        ))}
      </div>

      <div style={{
        border: "1px solid var(--border)",
        padding: "20px 24px",
        background: "var(--surface)",
        display: "grid", gridTemplateColumns: "1fr auto", gap: 24, alignItems: "center",
      }}>
        <div>
          <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 16, letterSpacing: "0.04em", textTransform: "uppercase", color: "var(--fg)", marginBottom: 6 }}>
            IT Needs To Approve?
          </div>
          <div style={{ fontSize: 12, color: "var(--fg-muted)", lineHeight: 1.6, maxWidth: 540 }}>
            We'll send your IT lead a one-page security summary covering our SOC 2 status, the exact scopes we need, and a revoke-anytime URL. They'll have it in 5 minutes.
          </div>
        </div>
        <button className="btn-ghost">Send To IT →</button>
      </div>
    </WizardFrame>
  );
}

// ── 08 — SCHEDULE KICKOFF ───────────────────────────────────────
function ArtKickoff({ client }) {
  const days = [
    { day: "MON", num: "28", slots: ["9:00", "10:30", "2:00"] },
    { day: "TUE", num: "29", slots: ["—", "1:00", "3:30"] },
    { day: "WED", num: "30", slots: ["9:30", "11:00", "2:30"] },
    { day: "THU", num: "01", slots: ["10:00", "—", "—"] },
    { day: "FRI", num: "02", slots: ["—", "—", "—"] },
  ];
  return (
    <WizardFrame
      stepKey="kickoff"
      client={client}
      mainEyebrow="08 · Schedule Kickoff"
      mainTitle={`Pick A<em>90-Minute Window.</em>`}
      mainSub={`Conrad + Jules + Mira on our side. We'll walk through everything you've uploaded, lock the first 30-day plan, and leave you with a one-page brief by EOD. All times Mountain.`}
      footerLeft={<>Selected: <em>Wed Apr 30 · 11:00 AM MT</em> · 90 min · video</>}
      footerRight={
        <>
          <button className="btn-ghost">← Back</button>
          <button className="btn-primary">Confirm Kickoff →</button>
        </>
      }
    >
      <div className="ob-cal-grid" style={{ marginBottom: 12 }}>
        <div className="ob-cal-team">
          <div className="ob-cal-host">
            <div className="ob-cal-host-avatar">CR</div>
            <div>
              <div className="ob-cal-host-name">Conrad Reiss<br/>+ 2 Others</div>
              <div className="ob-cal-host-role">Hosts · MT Time</div>
            </div>
          </div>
          <div className="ob-cal-meta">
            <div className="ob-cal-meta-row"><span className="k">Length</span><span className="v">90 minutes · video</span></div>
            <div className="ob-cal-meta-row"><span className="k">Where</span><span className="v">Google Meet · we send the link</span></div>
            <div className="ob-cal-meta-row"><span className="k">On Side</span><span className="v">Conrad · Jules · Mira</span></div>
            <div className="ob-cal-meta-row"><span className="k">Bring</span><span className="v">Sarah + Priya minimum; Marcus optional but welcome.</span></div>
            <div className="ob-cal-meta-row"><span className="k">Output</span><span className="v">One-page brief + 30-day plan by EOD</span></div>
          </div>
        </div>

        <div>
          <div className="ob-cal-week">
            <div className="ob-cal-week-label">Apr 28 — May 2</div>
            <div className="ob-cal-nav">
              <button>‹</button>
              <button>›</button>
            </div>
          </div>
          <div className="ob-cal-days">
            {days.map((d) => (
              <div key={d.day} className="ob-cal-day">
                <div className="ob-cal-day-head">
                  <span>{d.day}</span>
                  <span className="num">{d.num}</span>
                </div>
                {d.slots.map((s, i) => {
                  if (s === "—") return <button key={i} className="ob-cal-slot is-disabled" disabled>—</button>;
                  const selected = d.day === "WED" && s === "11:00";
                  return (
                    <button key={i} className={`ob-cal-slot ${selected ? "is-selected" : ""}`}>{s}</button>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div style={{
        border: "1px solid var(--border)",
        borderLeft: "2px solid var(--yellow)",
        padding: "16px 22px",
        marginTop: 18,
        fontSize: 12, color: "var(--fg-muted)", lineHeight: 1.7,
      }}>
        <span style={{ color: "var(--yellow)", letterSpacing: "0.18em", textTransform: "uppercase", fontSize: 10, marginRight: 12 }}>Heads up</span>
        We send a 5-minute async brief 24 hours before — you'll record a Loom answering three prompts so we walk in already aligned.
      </div>
    </WizardFrame>
  );
}

// ── 09 — YOU'RE IN ──────────────────────────────────────────────
function ArtDone({ client }) {
  const timeline = [
    { when: "TONIGHT",  title: "Kickoff confirmed in your calendar", body: "Google Meet link sent to all six attendees. ICS attached. We've blocked the 90 min on our side too.", who: "AUTO" },
    { when: "TUE 29",   title: "Welcome packet from Conrad",         body: "PDF + Loom walking through your brand vault as we received it. Flag anything mis-tagged before kickoff.", who: "CONRAD" },
    { when: "WED 30",   title: "Async brief due — 5 minutes",        body: "You record a Loom answering 3 prompts. We watch it before kickoff so we don't waste your time on context.", who: "YOU" },
    { when: "WED 30",   title: "Kickoff call · 11:00 AM MT",         body: "90 min. End of call: signed-off 30-day plan and a one-page brief in your Drive.", who: "ALL" },
    { when: "FRI MAY 2",title: "First production pre-light",         body: "Jules + a 2-person crew on a recon scout for the Q3 LP-letter shoot. No camera, just locations.", who: "JULES" },
    { when: "MON MAY 5",title: "First weekly Friday EOD readout",    body: "Loom + Notion dashboard. Cadence locked in. Reply in Slack — we don't do status meetings.", who: "MIRA" },
  ];
  return (
    <WizardFrame
      stepKey="done"
      client={client}
      footerLeft={<><span style={{ color: "var(--yellow)" }}>●</span> Intake complete · Apr 22, 4:38 PM MT</>}
      footerRight={
        <>
          <button className="btn-ghost">Download Brief PDF</button>
          <button className="btn-primary">Open Your Client Portal →</button>
        </>
      }
    >
      <div className="ob-done-mark">✓</div>
      <div className="ob-main-eyebrow">Intake Complete</div>
      <h1 className="ob-main-title">You're In, {client.firstName}.<em>Here's What Happens Next.</em></h1>
      <p className="ob-main-sub">
        Conrad just got pinged in Slack. Your three-pillar engagement is officially live — but you don't have to do anything else until your async brief on Wednesday. Below is the next two weeks, ordered by who-owes-what.
      </p>

      <div className="ob-section-label">
        <span>The First 14 Days</span>
        <span className="count">6 MOVES</span>
      </div>

      <div className="ob-timeline" style={{ marginBottom: 36 }}>
        {timeline.map((t, i) => (
          <div key={i} className="ob-timeline-row">
            <div className="ob-timeline-when">{t.when}</div>
            <div className="ob-timeline-dot"></div>
            <div>
              <div className="ob-timeline-title">{t.title}</div>
              <div className="ob-timeline-body">{t.body}</div>
            </div>
            <div className="ob-timeline-who">{t.who}</div>
          </div>
        ))}
      </div>

      <div className="ob-section-label">
        <span>Your B33HIVE Team</span>
        <span className="count">3 HUMANS · 1 SLACK</span>
      </div>

      <div className="ob-team-grid">
        {TEAM.map((m, i) => (
          <div key={i} className="ob-team-card">
            <div className="ob-team-card-num">{`0${i + 1}`}</div>
            <div className={`ob-team-card-avatar ${m.lead ? "lead" : ""}`}>{m.initials}</div>
            <div className="ob-team-card-name">{m.name}</div>
            <div className="ob-team-card-role">{m.role}</div>
            <div className="ob-team-card-bio">{m.bio}</div>
          </div>
        ))}
      </div>
    </WizardFrame>
  );
}

Object.assign(window, { ArtGoals, ArtAudience, ArtTools, ArtKickoff, ArtDone });
