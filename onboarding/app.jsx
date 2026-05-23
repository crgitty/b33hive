// app.jsx — mounts DesignCanvas with all 9 wizard step artboards
// + a Tweaks panel for module visibility / density / personalization.

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "showWelcome": true,
  "showScope": true,
  "showCompany": true,
  "showBrand": true,
  "showGoals": true,
  "showAudience": true,
  "showTools": true,
  "showKickoff": true,
  "showDone": true,
  "density": "spacious",
  "clientFirst": "Sarah",
  "clientLast": "Vance",
  "clientCompany": "Sterling Equity",
  "clientRole": "Founder"
}/*EDITMODE-END*/;

function App() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);

  const client = {
    firstName: t.clientFirst,
    lastName: t.clientLast,
    initials: ((t.clientFirst || "?")[0] + (t.clientLast || "?")[0]).toUpperCase(),
    role: t.clientRole,
    company: t.clientCompany,
    pillars: ["strategy", "production", "marketing"],
    deal: "$148K · 6-MONTH SPRINT",
  };

  // Build active module list from tweak toggles
  const modules = [];
  if (t.showWelcome)  modules.push("welcome");
  if (t.showScope)    modules.push("scope");
  if (t.showCompany)  modules.push("company");
  if (t.showBrand)    modules.push("brand");
  if (t.showGoals)    modules.push("goals");
  if (t.showAudience) modules.push("audience");
  if (t.showTools)    modules.push("tools");
  if (t.showKickoff)  modules.push("kickoff");
  if (t.showDone)     modules.push("done");

  // Build a list of artboards to render, in order, only for active modules
  const ART = {
    welcome:  { Comp: ArtWelcome,  label: "01 · Welcome" },
    scope:    { Comp: ArtScope,    label: "02 · Your Engagement" },
    company:  { Comp: ArtCompany,  label: "03 · Company Profile" },
    brand:    { Comp: ArtBrand,    label: "04 · Brand Vault" },
    goals:    { Comp: ArtGoals,    label: "05 · Goals + Metrics" },
    audience: { Comp: ArtAudience, label: "06 · Audience + Market" },
    tools:    { Comp: ArtTools,    label: "07 · Tools + Access" },
    kickoff:  { Comp: ArtKickoff,  label: "08 · Schedule Kickoff" },
    done:     { Comp: ArtDone,     label: "09 · You're In" },
  };

  // Pass the active-modules list down so each step rail reflects what's
  // actually in the user's onboarding (the Tweak toggles).
  const railModules = modules.length === Object.keys(ART).length ? null : modules;

  return (
    <React.Fragment>
      <DesignCanvas>
        <DCSection
          id="onboarding"
          title="Client Onboarding"
          subtitle={`B33HIVE × ${client.company} · personalized intake portal · 9 wizard steps`}
        >
          {modules.map((k) => {
            const { Comp, label } = ART[k];
            return (
              <DCArtboard
                key={k}
                id={k}
                label={label}
                width={AB_W}
                height={AB_H}
              >
                <Comp client={client} density={t.density} modules={railModules} />
              </DCArtboard>
            );
          })}
        </DCSection>
      </DesignCanvas>

      <TweaksPanel title="Tweaks">
        <TweakSection title="Modules" subtitle="Show or hide steps in the onboarding flow">
          <TweakToggle  label="01 · Welcome"           value={t.showWelcome}  onChange={(v) => setTweak("showWelcome", v)} />
          <TweakToggle  label="02 · Your Engagement"   value={t.showScope}    onChange={(v) => setTweak("showScope", v)} />
          <TweakToggle  label="03 · Company Profile"   value={t.showCompany}  onChange={(v) => setTweak("showCompany", v)} />
          <TweakToggle  label="04 · Brand Vault"       value={t.showBrand}    onChange={(v) => setTweak("showBrand", v)} />
          <TweakToggle  label="05 · Goals + Metrics"   value={t.showGoals}    onChange={(v) => setTweak("showGoals", v)} />
          <TweakToggle  label="06 · Audience + Market" value={t.showAudience} onChange={(v) => setTweak("showAudience", v)} />
          <TweakToggle  label="07 · Tools + Access"    value={t.showTools}    onChange={(v) => setTweak("showTools", v)} />
          <TweakToggle  label="08 · Schedule Kickoff"  value={t.showKickoff}  onChange={(v) => setTweak("showKickoff", v)} />
          <TweakToggle  label="09 · You're In"         value={t.showDone}     onChange={(v) => setTweak("showDone", v)} />
        </TweakSection>

        <TweakSection title="Density" subtitle="Spacing inside every step">
          <TweakRadio
            value={t.density}
            onChange={(v) => setTweak("density", v)}
            options={[
              { value: "spacious", label: "Spacious" },
              { value: "compact",  label: "Compact"  },
            ]}
          />
        </TweakSection>

        <TweakSection title="Client" subtitle="Who's logged in on every screen">
          <TweakText   label="First Name" value={t.clientFirst}   onChange={(v) => setTweak("clientFirst", v)} />
          <TweakText   label="Last Name"  value={t.clientLast}    onChange={(v) => setTweak("clientLast", v)} />
          <TweakText   label="Company"    value={t.clientCompany} onChange={(v) => setTweak("clientCompany", v)} />
          <TweakText   label="Role"       value={t.clientRole}    onChange={(v) => setTweak("clientRole", v)} />
        </TweakSection>
      </TweaksPanel>
    </React.Fragment>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
