export type ArtifactKind =
  | "release-notes"
  | "help-doc"
  | "demo-script"
  | "sales-enablement"
  | "customer-email";

export type Artifact = {
  kind: ArtifactKind;
  label: string;
  icon: string; // lucide icon name
  preview: string; // first line to show on the card
  body: string; // full content
};

export type Feature = {
  id: string;
  slug: string;
  title: string;
  shipsOn: string; // ISO
  brief: string;
  status: "live" | "drafting" | "planned";
  audience: string;
  artifacts: Artifact[];
  pmm: {
    name: string;
    role: string;
    avatar: string;
  };
};

export const FEATURES: Feature[] = [
  {
    id: "f-saml",
    slug: "f-saml",
    title: "SAML single sign-on",
    shipsOn: "2026-04-24",
    brief:
      "We're shipping SAML SSO on the Enterprise plan. Supports Okta, Azure AD, and Google Workspace. SCIM provisioning in public beta. The ask is: write the five artifacts so Sales can start attaching it to every Enterprise deal by Monday.",
    status: "live",
    audience: "IT & security buyers · Enterprise plan only",
    pmm: {
      name: "Maya Alves",
      role: "PMM · Enterprise",
      avatar: "https://randomuser.me/api/portraits/women/44.jpg",
    },
    artifacts: [
      {
        kind: "release-notes",
        label: "Release notes",
        icon: "newspaper",
        preview: "Enterprise plan customers can now configure SAML SSO...",
        body: "**Enterprise plan customers can now configure SAML SSO** with Okta, Azure AD, and Google Workspace. SCIM user provisioning is available in public beta. Configure under **Settings → Security → Single Sign-On**. No change to existing session lifetimes. See docs.primer.app/saml.",
      },
      {
        kind: "help-doc",
        label: "Help doc",
        icon: "book-open",
        preview: "Setting up SAML SSO with your identity provider...",
        body: "### Setting up SAML SSO\n\nSAML SSO is available on the Enterprise plan. Setup takes 10–15 minutes and requires admin access to both your Primer workspace and your identity provider.\n\n**Before you start:** Confirm your plan has SSO enabled (visible under Settings → Billing). If not, contact support.\n\n**Step 1.** Navigate to Settings → Security → Single Sign-On → Configure.\n**Step 2.** Copy the ACS URL and Entity ID into your identity provider's SAML application.\n**Step 3.** Paste the IdP metadata URL (or upload the XML) back into Primer.\n**Step 4.** Click Test; Primer will attempt a round-trip authentication with your admin account.\n**Step 5.** When the test succeeds, enable SSO for your workspace. Existing sessions remain valid.\n\nSee the IdP-specific guides below for Okta, Azure AD, and Google Workspace.",
      },
      {
        kind: "demo-script",
        label: "Demo script",
        icon: "clapperboard",
        preview: "AE opens Settings → Security and says: 'This is the...'",
        body: "**[AE opens the customer's demo workspace.]**\n\n**AE:** \"You mentioned that security review was a blocker last quarter. Let me show you what that looks like inside Primer.\"\n\n*[Opens Settings → Security.]*\n\n**AE:** \"This is the security surface. SAML, SCIM, audit log, and session-level controls, all in one place. We support Okta, Azure AD, and Google Workspace; the setup your IT team would do lives right here.\"\n\n**AE:** \"One of our recent rollouts — a 600-seat Okta team — went live in 14 minutes, start to finish. Let me show you what that 14 minutes looks like.\"\n\n*[Walks through the 5-step setup.]*\n\n**AE:** \"Any questions before I show you what the provisioning side looks like?\"",
      },
      {
        kind: "sales-enablement",
        label: "Sales enablement",
        icon: "briefcase",
        preview: "Positioning: SSO is Enterprise-only; tie to annual...",
        body: "**Positioning.** SAML SSO is an Enterprise-tier feature. Use it as the anchor when you're moving a Team-plan account toward annual Enterprise. Don't lead with it on Growth; lead with it when security review is the hold-up.\n\n**Objections.**\n\n- *\"We already use Okta for everything else.\"* → Our setup is 10–15 minutes; we've got the IdP-specific guide attached. Most Okta admins finish it in the same meeting.\n- *\"What about SCIM?\"* → Public beta. Tell them: fully supported for the three IdPs above, edge-case on custom IdPs. If they push, loop in Solutions Eng.\n- *\"What does it cost?\"* → Included at the Enterprise tier. Don't discount Enterprise to get SSO; the SSO is the reason to move the customer to Enterprise.\n\n**One-liner for outbound:** \"If your IT team asked about SSO last quarter and you shelved the upgrade, Monday is a good time to un-shelve it.\"",
      },
      {
        kind: "customer-email",
        label: "Customer email (CS)",
        icon: "mail",
        preview: "Hi [name], quick update — SAML SSO is live on...",
        body: "Subject: SAML SSO is live on your plan\n\nHi [Name],\n\nQuick update: **SAML SSO is now live** on the Enterprise plan, which means your workspace is eligible. Setup is 10–15 minutes with Okta, Azure AD, or Google Workspace; we have a guide for each.\n\nI remember you flagged SSO back in February as something your security team was asking about. Want me to hop on a 20-minute call with your IT lead to walk them through the setup?\n\nAlso, SCIM provisioning is in public beta if auto-offboarding is on the list.\n\n— Maya",
      },
    ],
  },
  {
    id: "f-rollouts",
    slug: "f-rollouts",
    title: "Progressive rollouts",
    shipsOn: "2026-05-08",
    status: "drafting",
    audience: "Product-led growth teams · available on Team and above",
    brief:
      "Shipping 2 weeks from now: percentage-based rollouts for any feature flag. Attach a rollout to a flag; define the step plan (1% → 10% → 25% → 100%); auto-advance on health metrics. Need the 5 artifacts staged for the launch.",
    pmm: {
      name: "Daniel Rodriguez",
      role: "PMM · Growth",
      avatar: "https://randomuser.me/api/portraits/men/32.jpg",
    },
    artifacts: [
      { kind: "release-notes", label: "Release notes", icon: "newspaper", preview: "Progressive rollouts for every feature flag...", body: "**Progressive rollouts** are now available on Team and above. Attach a rollout plan to any feature flag; define percentage steps (e.g., 1% → 10% → 25% → 100%); Primer auto-advances when health metrics clear your thresholds." },
      { kind: "help-doc", label: "Help doc", icon: "book-open", preview: "Configuring a progressive rollout...", body: "### Configuring a progressive rollout\n\nA progressive rollout is a sequenced plan that moves a feature flag from a small audience to full availability, with automatic pauses on health signals.\n\n**Step 1.** Open any feature flag → Rollout tab → Enable progressive.\n**Step 2.** Define steps (default: 1% / 10% / 25% / 100%).\n**Step 3.** Attach health metrics — error rate, p99 latency, or a custom event rate.\n**Step 4.** Set the dwell time between steps (default: 1 hour).\n\nPrimer will advance automatically, or page you if any metric exceeds the threshold." },
      { kind: "demo-script", label: "Demo script", icon: "clapperboard", preview: "AE: 'Let me show you the difference between...'", body: "**AE:** \"Let me show you the difference between a feature flag and a feature flag with a plan.\" *[Opens a flag.]* \"Here's the flag. Here's the rollout plan attached to it. 1% of traffic today, 10% tomorrow, 25% by Friday. If error rate ever crosses 0.5%, we pause. If it doesn't, we advance automatically.\"" },
      { kind: "sales-enablement", label: "Sales enablement", icon: "briefcase", preview: "For product-led teams replacing LaunchDarkly...", body: "**Positioning.** For product-led teams that currently use LaunchDarkly or GrowthBook — the progressive rollout is our wedge.\n\n**Objections.**\n- *\"We already have feature flags.\"* → Flags without a rollout plan are just boolean switches. Progressive adds the plan.\n- *\"What about edge targeting?\"* → Edge targeting is on the roadmap for Q3." },
      { kind: "customer-email", label: "Customer email (CS)", icon: "mail", preview: "Hi [name], heads-up — progressive rollouts...", body: "Subject: Progressive rollouts — free trial for your team\n\nHi [Name],\n\nHeads-up: progressive rollouts ship May 8. You mentioned in our last QBR that your team was manually advancing percentages during launches; you can now set a plan and walk away.\n\nWant early access? We're doing a small beta next week." },
    ],
  },
  {
    id: "f-audit",
    slug: "f-audit",
    title: "Immutable audit log export",
    shipsOn: "2026-05-22",
    status: "planned",
    audience: "Compliance buyers · Enterprise plan",
    brief:
      "Shipping in 4 weeks: one-click export of the audit log to S3 with hash-chained, tamper-evident records. Targets SOC 2 / ISO 27001 auditor readiness. Draft the 5 artifacts now so we can push during the next compliance-team outbound window.",
    pmm: {
      name: "Priya Patel",
      role: "PMM · Compliance",
      avatar: "https://randomuser.me/api/portraits/women/68.jpg",
    },
    artifacts: [
      { kind: "release-notes", label: "Release notes", icon: "newspaper", preview: "Immutable audit log export lands for Enterprise...", body: "**Immutable audit log export** is now available for Enterprise customers. One-click export to your S3 bucket with hash-chained records; tamper-evident out of the box." },
      { kind: "help-doc", label: "Help doc", icon: "book-open", preview: "Exporting your audit log to S3...", body: "### Exporting your audit log to S3\n\nEnable under Settings → Compliance → Audit log export. Connect your S3 bucket via IAM role. Primer writes a daily export with a hash chain; any tampering invalidates the chain." },
      { kind: "demo-script", label: "Demo script", icon: "clapperboard", preview: "AE: 'When your auditor asks for the log, here's what...'", body: "**AE:** \"When your auditor asks for the log, here's what they get.\" *[Shows the export S3 bucket.]* \"Every record hashed, every batch chained to the previous. If anyone tampers, the hash breaks; the auditor sees it immediately.\"" },
      { kind: "sales-enablement", label: "Sales enablement", icon: "briefcase", preview: "Use this for SOC 2 / ISO 27001 conversations...", body: "**Positioning.** For customers in active SOC 2 or ISO 27001 audits. The export is the proof artifact auditors want; it's what keeps your customer out of a Class 3 finding.\n\n**Objections.**\n- *\"We already have logs in CloudTrail.\"* → CloudTrail is infra; this is product-surface events (who did what in the product)." },
      { kind: "customer-email", label: "Customer email (CS)", icon: "mail", preview: "Hi [name], heads-up for your next audit...", body: "Subject: For your next SOC 2 review\n\nHi [Name],\n\nYou mentioned your SOC 2 audit is up for renewal in Q3. We're shipping immutable audit log export on May 22 — hash-chained records straight to your S3. Happy to set up a walk-through with your compliance lead ahead of the audit." },
    ],
  },
];

export function getFeature(slug: string) {
  return FEATURES.find((f) => f.slug === slug);
}

export function statusConfig(s: Feature["status"]) {
  return {
    live: { label: "SHIPPED", ink: "var(--accent)", soft: "var(--accent-soft)" },
    drafting: { label: "DRAFTING", ink: "var(--magenta)", soft: "var(--magenta-soft)" },
    planned: { label: "PLANNED", ink: "var(--ink-3)", soft: "var(--paper-2)" },
  }[s];
}

export function fmtDate(iso: string) {
  const d = new Date(iso + "T00:00:00Z");
  return d
    .toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" })
    .toUpperCase();
}
