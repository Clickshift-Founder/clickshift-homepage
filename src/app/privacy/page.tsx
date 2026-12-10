import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { SITE } from "@/lib/site";

export const metadata: Metadata = { title: "Privacy", alternates: { canonical: "/privacy" } };

const md = `ClickShift ("we") runs clickshift.io. This page explains what we collect on this website and why.

## What we collect

- **Project briefs:** when you send a brief, we store what you wrote (name, email, organisation, budget, timeline and message) in our database (hosted by Neon) so we can reply and follow up. We send you an automatic confirmation by email through our email provider, Resend.
- **Newsletter sign-ups:** your email address, stored in our database (hosted by Neon) so we can send the Journal. Every email has an unsubscribe link, and you can ask us to remove you at any time.
- **Our own visitor analytics:** which pages are visited, for how long, how far down the page, the site that referred you, your device type, browser and approximate location (country and city, worked out by our hosting provider from your connection). We do **not** store your IP address and we do **not** use cookies for this. Your browser keeps a random identifier so we can count returning visitors; you can clear it at any time by clearing this site's data. If your browser sends **Do Not Track** or **Global Privacy Control**, we don't record your visit at all.
- **Google Analytics:** also records pages visited, device type and approximate location, using its own cookies.
- If you send a brief from the same browser, we can see which pages you read before writing to us. We use this only to answer you better.

## What we don't do

- We don't sell or rent personal data.
- We don't use your data to train AI models.
- We keep analytics for as long as it is useful to understand trends, and briefs for as long as we are in conversation with you or have a working relationship.

## Social publishing tools (X and LinkedIn)

We build and run our own social publishing assistant. It drafts posts for accounts that belong to our own team and, after a person approves each post, publishes it through the official X API and LinkedIn API. It is not offered to the public.

- **What it can access:** only the accounts that connected it, and only with the permissions shown on the X or LinkedIn consent screen (for example, publishing posts and reading the connected account's basic profile and its own posts' metrics).
- **What it stores:** the access tokens the platform issues (kept encrypted on our own server, never in a browser), the drafts it writes, what was approved and published, and the public performance of those posts. It does not collect data about other people's accounts, followers or private messages.
- **What it never does:** it doesn't post without a person's approval, sell or share data, use platform data for advertising, or train AI models on it.
- **Disconnecting:** the account owner can revoke access at any time in X (Settings → Security and account access → Apps and sessions) or LinkedIn (Settings → Data privacy → Permitted services). We then delete the stored tokens; you can also ask us to delete the drafts and records.

## Client work

When we build systems for clients, their data is handled under a separate written agreement with each client, including the privacy controls described in our case studies.

## Your rights

You can ask us to see, correct or delete any personal data we hold about you. Write to [${SITE.email}](mailto:${SITE.email}). Under Nigeria's Data Protection Act 2023, the UK GDPR and the EU GDPR, you can also complain to your data protection authority.`;

export default function Privacy() {
  return <LegalPage title="Privacy" updated="10 December 2026" md={md} />;
}
