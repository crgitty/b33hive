// shell.jsx — WizardFrame: shared chrome (topbar, step rail, footer)
// used by every artboard.

const TEAM = [
  { initials: "CR", name: "Conrad Reiss",  role: "Strategy Lead",    bio: "Your day-to-day. Owns the brief, the brand brief, and your monthly review.",  lead: true },
  { initials: "JO", name: "Jules Otero",   role: "Production Lead",  bio: "Director of photography. Owns every shoot from pre-light to delivery.", lead: false },
  { initials: "MK", name: "Mira Kanai",    role: "Marketing Lead",   bio: "Paid + organic distribution. Owns the media plan and the dashboards.",  lead: false },
];

const STEPS = [
  { key: "welcome",   num: "01", label: "Welcome",            sub: "Personal intro from Conrad",         time: "1 MIN" },
  { key: "scope",     num: "02", label: "Your Engagement",    sub: "Confirm pillars + commercial terms", time: "2 MIN" },
  { key: "company",   num: "03", label: "Company Profile",    sub: "Legal entity + decision-makers",     time: "4 MIN" },
  { key: "brand",     num: "04", label: "Brand Vault",        sub: "Logos, fonts, guidelines, footage",  time: "6 MIN" },
  { key: "goals",     num: "05", label: "Goals + Metrics",    sub: "What \u201Cwon\u201D looks like at month 6",       time: "5 MIN" },
  { key: "audience",  num: "06", label: "Audience + Market",  sub: "ICP, competitors, positioning",      time: "5 MIN" },
  { key: "tools",     num: "07", label: "Tools + Access",     sub: "Slack, Drive, Figma, calendars",     time: "3 MIN" },
  { key: "kickoff",   num: "08", label: "Schedule Kickoff",   sub: "90 minutes with Conrad + Jules",     time: "1 MIN" },
  { key: "done",      num: "09", label: "You're In",          sub: "What happens between now and shoot day", time: "READ" },
];

// Default client; can be overridden per artboard via prop (e.g. for "first-load empty" vs "filled" states)
const CLIENT_DEFAULT = {
  firstName: "Sarah",
  lastName: "Vance",
  initials: "SV",
  role: "Founder",
  company: "Sterling Equity",
  pillars: ["strategy", "production", "marketing"], // bought 3 of 5
  deal: "$148K · 6-MONTH SPRINT",
};

function WizardFrame({ stepKey, client = CLIENT_DEFAULT, modules = null, density = "spacious", children, footerLeft, footerRight, mainEyebrow, mainTitle, mainSub }) {
  // modules: optional array of step keys to show. null = all.
  const visibleSteps = (modules && modules.length)
    ? STEPS.filter((s) => modules.includes(s.key) || s.key === "welcome" || s.key === "done" || s.key === stepKey)
    : STEPS;
  const currentIdx = visibleSteps.findIndex((s) => s.key === stepKey);
  const total = visibleSteps.length;
  const pct = stepKey === "done" ? 100 : Math.round(((currentIdx) / (total - 1)) * 100);
  const currentNum = String(currentIdx + 1).padStart(2, "0");

  return (
    <div className={`ob-shell density-${density}`}>
      <header className="ob-top">
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div className="ob-logo">B33<em>HIVE</em></div>
          <div style={{ width: 1, height: 18, background: "var(--border-2)" }}></div>
          <div style={{ fontSize: 10, letterSpacing: "0.22em", textTransform: "uppercase", color: "var(--fg-muted)" }}>
            Client Onboarding
          </div>
        </div>
        <div className="ob-top-center">
          {client.company} <span style={{ color: "var(--yellow)" }}>·</span> {currentNum} / {String(total).padStart(2, "0")}
        </div>
        <div className="ob-top-right">
          <div className="ob-save-status">Auto-saved · 2s ago</div>
          <div className="ob-client-chip">
            <div className="ob-avatar">{client.initials}</div>
            <div className="ob-client-chip-text">
              <span className="name">{client.firstName} {client.lastName}</span>
              <span className="role">{client.role} · {client.company}</span>
            </div>
          </div>
        </div>
      </header>

      <div className="ob-body">
        <aside className="ob-rail">
          <div className="ob-rail-head">
            <div className="ob-rail-eyebrow">Sprint 24Q3</div>
            <div className="ob-rail-title">Your<em>Intake.</em></div>
          </div>

          <div className="ob-rail-progress">
            <span>Progress</span>
            <span>{pct}%</span>
          </div>
          <div className="ob-rail-progress-bar" style={{ "--ob-pct": pct + "%" }}></div>

          <ol className="ob-steps">
            {visibleSteps.map((s, i) => {
              const isActive = s.key === stepKey;
              const isDone = i < currentIdx || stepKey === "done";
              return (
                <li key={s.key} className={`ob-step ${isActive ? "is-active" : ""} ${isDone ? "is-done" : ""}`}>
                  <span className="ob-step-num">{s.num}</span>
                  <span>
                    <span className="ob-step-label">{s.label}</span>
                    <span className="ob-step-sub">{s.sub}</span>
                  </span>
                  <span className="ob-step-badge">
                    {isDone ? "✓" : isActive ? "·" : s.time}
                  </span>
                </li>
              );
            })}
          </ol>

          <div className="ob-rail-foot">
            <div className="ob-rail-foot-label">Your B33HIVE Team</div>
            <div className="ob-team-row">
              {TEAM.map((m, i) => (
                <div key={i} className={`ob-team-avatar ${m.lead ? "lead" : ""}`}>{m.initials}</div>
              ))}
            </div>
            <div className="ob-rail-foot-help">
              Stuck on a question? <a href="#">Ping Conrad</a> — he replies inside an hour during the day.
            </div>
          </div>
        </aside>

        <main className="ob-main">
          <div className="ob-main-inner">
            {mainEyebrow && <div className="ob-main-eyebrow">{mainEyebrow}</div>}
            {mainTitle && <h1 className="ob-main-title" dangerouslySetInnerHTML={{ __html: mainTitle }}></h1>}
            {mainSub && <p className="ob-main-sub">{mainSub}</p>}
            {children}
          </div>
          <footer className="ob-foot">
            <div className="ob-foot-meta">
              {footerLeft || <>Step <em>{currentNum}</em> of {String(total).padStart(2, "0")} · everything saves automatically</>}
            </div>
            <div className="ob-actions">
              {footerRight}
            </div>
          </footer>
        </main>
      </div>
    </div>
  );
}

Object.assign(window, { WizardFrame, TEAM, STEPS, CLIENT_DEFAULT });
