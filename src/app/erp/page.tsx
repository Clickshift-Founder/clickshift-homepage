import type { Metadata } from "next";
import { Arrow, Button, Container, Eyebrow, H2, PageHero } from "@/components/ui";
import { Reveal } from "@/components/Interactive";
import ErpCalculator from "@/components/ErpCalculator";
import FinalCta from "@/components/FinalCta";

// ERP Solutions (founder, 2026-12-10): one system of record for a growing business. Positioning: the cost of NOT having
// one compounds; it is measured in multiples. No industry statistics here: the calculator uses the visitor's own numbers.

export const metadata: Metadata = {
  title: "ERP Solutions: one system for finance, stock, sales, people and reporting",
  description:
    "ClickShift designs and implements ERP systems for startups and growing companies: finance, inventory, procurement, sales, HR and payroll, projects and live reporting in one place. Mapped to how you work, migrated cleanly, and built to scale.",
  alternates: { canonical: "/erp" },
};

const COSTS = [
  { t: "Hours that disappear", d: "The same sale is typed into a spreadsheet, an invoice, the accounts and a report. Every copy is paid time, and every copy is a chance for a mistake." },
  { t: "Stock you can't see", d: "Without live stock you either run out and lose the order, or over-buy and tie cash up on the shelf. Both are invisible until month end." },
  { t: "Cash that waits", d: "Invoices go out late, payments aren't matched, and nobody knows who owes what today. The money is yours, it just isn't in the bank." },
  { t: "Decisions on old numbers", d: "When reports take a week to assemble, you price, hire and buy on last month's picture. The cost is the opportunity you didn't see." },
  { t: "A ceiling on growth", d: "Each new branch, warehouse or product line needs more people to hold it together by hand. Growth gets slower and more expensive exactly when it should speed up." },
  { t: "Risk you carry quietly", d: "No audit trail, no approvals, key knowledge in one person's head. A tax review, a donor audit or one resignation exposes all of it." },
];

const MODULES = [
  "Finance and accounting: ledger, payables, receivables, bank reconciliation, multi-currency",
  "Inventory and warehouses: live stock by location, transfers, reorder points, batches and expiry",
  "Procurement: requests, approvals, purchase orders, supplier bills and landed cost",
  "Sales and CRM: quotes, orders, invoices, payment links, customer history",
  "HR and payroll: staff records, leave, payroll runs and payslips",
  "Projects and job costing: budgets against actuals, time and materials",
  "Manufacturing: bills of materials, production orders, raw-material planning",
  "Point of sale and e-commerce, synced to the same stock and books",
  "Dashboards: cash, margin, stock and sales, live, for every level of the business",
  "Audit trail and approvals on every money movement",
];

const INDUSTRIES = [
  { t: "Import, export and distribution", w: "Landed cost per item (duty, freight, exchange rate), stock by warehouse, supplier payments in several currencies, and margin per shipment instead of per guess." },
  { t: "Manufacturing and FMCG", w: "Bills of materials, production planning, raw-material reorders and batch tracking, so you know the true cost of every unit you make." },
  { t: "Retail and multi-branch", w: "Every till and branch on one stock and one set of books, daily cash reconciled automatically, transfers between branches tracked." },
  { t: "Agriculture and agro-processing", w: "Farmer and outgrower records, input loans, harvest intake and grading, and traceability that export buyers ask for." },
  { t: "Clinics, pharmacies and labs", w: "Drug and consumable stock with expiry, billing and insurance claims, procurement with approvals." },
  { t: "Schools and training providers", w: "Fees and scholarships, payroll, procurement and grant reporting, with parents and sponsors paid and receipted cleanly." },
  { t: "NGOs and development programmes", w: "Fund accounting per donor and project, beneficiary payments, procurement with an audit trail, and donor reports in hours, not weeks." },
  { t: "Construction and real estate", w: "Project costing against budget, materials and subcontractor payments, buyers' instalment plans tracked to the last payment." },
  { t: "Logistics and transport", w: "Fleet, trips, fuel and maintenance, driver pay and customer invoicing tied to each delivery." },
  { t: "Hotels, restaurants and hospitality", w: "Food and beverage costing, stock, bookings and payroll, so the margin on every plate and room is visible." },
  { t: "Agencies and professional services", w: "Projects, time, utilisation and billing in one place, so every hour worked becomes an hour invoiced." },
  { t: "Startups and fintech", w: "Revenue, payouts and fees reconciled automatically, investor-ready reporting, and a finance stack that won't need replacing at Series A." },
];

const STEPS = [
  { n: "01", t: "Map", d: "We sit with each team and map how money, stock and information really move today." },
  { n: "02", t: "Choose", d: "We recommend the platform that fits your size, budget and future: an open-source ERP, a suite you already use, or a custom build when nothing fits." },
  { n: "03", t: "Design", d: "Your processes, approvals and reports configured before a single record moves." },
  { n: "04", t: "Migrate", d: "Customers, suppliers, products, balances and history cleaned and moved, then checked line by line." },
  { n: "05", t: "Connect", d: "Banks, payments, e-commerce, messaging and the tools you keep, wired in with alerts and retries." },
  { n: "06", t: "Train and run", d: "Training per role, a runbook, and optional support while the system grows with you." },
];

// Pricing (founder, 2026-12-11): ranges, plus "we tailor it". Software licences are quoted separately.
const PACKAGES = [
  { t: "Mapping session", w: "Process map, platform choice and a written quote. The fee comes off the build.", p: "$500 – $1,500", time: "1–2 weeks" },
  { t: "Starter", w: "Finance, inventory and sales for up to about 20 users. Standard set-up, data moved over.", p: "$5,000 – $12,000", time: "4–6 weeks" },
  { t: "Growth", w: "Several branches, purchasing, HR and payroll, integrations and custom reports.", p: "$15,000 – $40,000", time: "8–14 weeks" },
  { t: "Enterprise", w: "Custom modules, several companies or countries.", p: "From $50,000", time: "Quoted" },
  { t: "Support", w: "Monthly fixes, changes and training.", p: "$500 – $3,000 a month", time: "Ongoing" },
];

export default function ErpPage() {
  return (
    <>
      <PageHero
        n="UNIT 03"
        eyebrow="ERP Solutions"
        title={
          <>
            One system for the whole business. <span className="text-signal">Not twelve spreadsheets.</span>
          </>
        }
        intro="Finance, stock, sales, purchasing, people and reporting in one place, so every number is entered once and seen by everyone who needs it, live. We design and implement ERP systems for startups and growing companies, mapped to how you actually work."
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button href="/contact?service=erp" variant="signal">
            Map my business <Arrow />
          </Button>
          <Button href="#cost" variant="ghost-dark">
            What waiting costs
          </Button>
        </div>
      </PageHero>

      {/* THE COST OF NOT HAVING ONE */}
      <section className="bg-paper py-16 sm:py-24">
        <Container>
          <Reveal>
            <Eyebrow n="01">The cost of not having one</Eyebrow>
            <H2 className="mt-4 max-w-3xl">An ERP is paid for once. Running without one is paid for every month.</H2>
            <p className="mt-4 max-w-2xl text-mute">
              And that cost compounds. Every new branch, product line or hire multiplies the copying, the reconciling and the mistakes, which is why the gap is measured in multiples, not percentages.
            </p>
          </Reveal>
          <div className="mt-12 grid gap-px overflow-hidden rounded-[22px] border border-ink/10 bg-ink/10 sm:grid-cols-2 lg:grid-cols-3">
            {COSTS.map((c, i) => (
              <Reveal key={c.t} delay={i * 50}>
                <div className="h-full bg-paper p-6">
                  <span className="font-mono text-[12px] text-cobalt">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-3 font-display text-2xl tracking-tight">{c.t}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-mute">{c.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* CALCULATOR */}
      <section id="cost" className="scroll-mt-20 bg-ink py-16 text-paper sm:py-24">
        <Container>
          <Reveal>
            <Eyebrow n="02" tone="dark">
              Your number
            </Eyebrow>
            <H2 className="mt-4 max-w-2xl">Put in your own numbers. See the multiple.</H2>
          </Reveal>
          <div className="mt-10">
            <ErpCalculator />
          </div>
        </Container>
      </section>

      {/* INDUSTRIES */}
      <section className="bg-paper-2 py-16 sm:py-24">
        <Container>
          <Reveal>
            <Eyebrow n="03">Where it changes the most</Eyebrow>
            <H2 className="mt-4 max-w-3xl">Different industries, the same problem: the business outgrew its tools.</H2>
          </Reveal>
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {INDUSTRIES.map((x, i) => (
              <Reveal key={x.t} delay={(i % 3) * 50}>
                <li className="h-full rounded-[22px] bg-white p-6">
                  <h3 className="font-display text-xl tracking-tight">{x.t}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-mute">{x.w}</p>
                </li>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      {/* WHAT YOU GET */}
      <section className="bg-paper py-16 sm:py-24">
        <Container className="grid gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <Eyebrow n="04">What's inside</Eyebrow>
            <H2 className="mt-4">Only the parts you need, connected from day one.</H2>
            <p className="mt-4 text-mute">
              Most businesses start with finance and stock, then add the rest as they grow. Everything shares one set of records, so nothing is typed twice.
            </p>
          </Reveal>
          <ul className="space-y-3 lg:col-span-7">
            {MODULES.map((m) => (
              <li key={m} className="flex gap-3 text-[16px]">
                <svg viewBox="0 0 16 16" width="16" height="16" className="mt-1.5 shrink-0 text-cobalt" aria-hidden>
                  <path d="M3 8.5l3 3 7-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span className="text-ink/85">{m}</span>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* PRICING */}
      <section id="pricing" className="scroll-mt-20 bg-paper-2 py-16 sm:py-24">
        <Container>
          <Reveal>
            <Eyebrow n="05">Pricing</Eyebrow>
            <H2 className="mt-4 max-w-3xl">Clear ranges to plan with. A price that fits you.</H2>
            <p className="mt-4 max-w-2xl text-mute">
              Every business is different, so these are starting ranges, not a menu. We can tailor the scope, phasing and payment plan to your needs and agree terms that work for both sides.
            </p>
          </Reveal>
          <ul className="mt-12 grid gap-px overflow-hidden rounded-[22px] border border-ink/10 bg-ink/10">
            {PACKAGES.map((x, i) => (
              <Reveal key={x.t} delay={i * 40}>
                <li className="grid gap-2 bg-white p-6 sm:grid-cols-12 sm:items-baseline sm:gap-6">
                  <h3 className="font-display text-xl tracking-tight sm:col-span-3">{x.t}</h3>
                  <p className="text-[15px] leading-relaxed text-mute sm:col-span-5">{x.w}</p>
                  <p className="font-mono text-[15px] text-ink sm:col-span-3 sm:text-right">{x.p}</p>
                  <p className="font-mono text-[12px] uppercase tracking-wide text-cobalt sm:col-span-1 sm:text-right">{x.time}</p>
                </li>
              </Reveal>
            ))}
          </ul>
          <p className="mt-6 max-w-2xl text-[14px] text-mute">
            Prices are in US dollars. Software licences, where a platform needs them, are quoted separately.
          </p>
          <div className="mt-8">
            <Button href="/contact?service=erp" variant="ink">
              Talk about your budget <Arrow />
            </Button>
          </div>
        </Container>
      </section>

      {/* HOW WE DELIVER */}
      <section className="bg-paper py-16 sm:py-24">
        <Container>
          <Reveal>
            <Eyebrow n="06">How we deliver</Eyebrow>
            <H2 className="mt-4 max-w-2xl">Six steps, and you own all of it.</H2>
          </Reveal>
          <ol className="mt-12 grid gap-px overflow-hidden rounded-[22px] border border-ink/10 bg-ink/10 sm:grid-cols-2 lg:grid-cols-3">
            {STEPS.map((s, i) => (
              <Reveal key={s.n} delay={i * 50}>
                <li className="h-full bg-paper p-6">
                  <span className="font-mono text-[12px] text-cobalt">{s.n}</span>
                  <h3 className="mt-3 font-display text-2xl tracking-tight">{s.t}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-mute">{s.d}</p>
                </li>
              </Reveal>
            ))}
          </ol>
          <p className="mt-8 max-w-2xl text-mute">
            Every ERP we deliver is held to the 2045 Standard: it keeps an audit trail, protects your data, alerts a person when something breaks, and can grow without being rebuilt. Each project gets a written quote after we map your business.
          </p>
          <div className="mt-8">
            <Button href="/contact?service=erp" variant="ink">
              Start with a mapping session <Arrow />
            </Button>
          </div>
        </Container>
      </section>

      <FinalCta />
    </>
  );
}
