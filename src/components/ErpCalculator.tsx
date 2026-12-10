"use client";
// "The cost of waiting" for /erp (2026-12-10). Every number comes from the visitor's own inputs: no industry averages,
// no invented percentages (CLAUDE.md: never add a number without a source).
import Link from "next/link";
import { useState } from "react";
import { Slider } from "@/components/Interactive";

export default function ErpCalculator() {
  const [people, setPeople] = useState(4);
  const [hours, setHours] = useState(8);
  const [rate, setRate] = useState(10);
  const [leak, setLeak] = useState(1500);
  const [budget, setBudget] = useState(15000);

  const labour = people * hours * rate * 48;
  const leakage = leak * 12;
  const yearly = labour + leakage;
  const multiple = budget > 0 ? yearly / budget : 0;
  const fmt = (n: number) => "$" + Math.round(n).toLocaleString("en-US");

  return (
    <div className="grid gap-6 rounded-[26px] border border-white/10 bg-ink-2 p-5 sm:p-8 lg:grid-cols-2 lg:gap-10">
      <div className="space-y-7">
        <Slider label="People who re-type, reconcile or chase data between tools" value={people} set={setPeople} min={1} max={50} step={1} suffix="" />
        <Slider label="Hours a week each of them spends on it" value={hours} set={setHours} min={1} max={30} step={1} suffix=" h" />
        <Slider label="What an hour of their time costs you" value={rate} set={setRate} min={2} max={100} step={1} suffix="" format={(n) => "$" + n + "/h"} hint="Salary plus overheads, divided by hours worked" />
        <Slider label="Money that leaks each month" value={leak} set={setLeak} min={0} max={50000} step={250} suffix="" format={(n) => "$" + n.toLocaleString("en-US")} hint="Stock-outs and lost orders, write-offs, late or missed invoices, overpaid suppliers. Your own estimate." />
        <Slider label="A budget you would consider for a system" value={budget} set={setBudget} min={2000} max={150000} step={1000} suffix="" format={(n) => "$" + n.toLocaleString("en-US")} />
      </div>
      <div className="flex flex-col justify-between rounded-2xl bg-signal p-6 text-ink sm:p-8">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink/60">Running without one costs you</p>
          <p className="mt-1 font-display text-5xl tracking-[-0.04em] tabular-nums sm:text-6xl">{fmt(yearly)}<span className="text-xl"> / yr</span></p>
          <p className="mt-2 text-[14px] text-ink/70">{fmt(labour)} in time, {fmt(leakage)} in leaks.</p>
          <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.2em] text-ink/60">That is your budget</p>
          <p className="mt-1 font-display text-5xl tracking-[-0.04em] tabular-nums sm:text-6xl">{multiple >= 10 ? Math.round(multiple) : multiple.toFixed(1)}×<span className="text-xl"> every year</span></p>
          <p className="mt-4 text-[15px] text-ink/75">
            Every month you wait costs about <b>{fmt(yearly / 12)}</b>, and the number grows with each new branch, product line or hire.
          </p>
        </div>
        <Link href="/contact?service=erp" className="mt-8 inline-flex min-h-12 items-center justify-center rounded-full bg-ink px-6 text-[15px] font-medium text-paper hover:bg-cobalt">
          Map my business for an ERP
        </Link>
        <p className="mt-3 text-[12px] text-ink/55">An estimate from your own inputs (48 working weeks a year), not a promise.</p>
      </div>
    </div>
  );
}
