"use client";

import { useState, type FormEvent } from "react";
import { SECTORS } from "@/components/forms/ContactForm";
import { Button, Field, inputClass } from "@/components/ui/primitives";
import { submitLead } from "@/lib/forms";

type State = { status: "idle" | "submitting" | "done" } | { status: "error"; message: string };

const SITE_COUNTS = ["1 site", "2–5 sites", "6–20 sites", "More than 20 sites"] as const;

/** Early-access request for the Energy & Carbon Portal. */
export function PortalAccessForm() {
  const [state, setState] = useState<State>({ status: "idle" });

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const get = (k: string) => String(fd.get(k) ?? "").trim();
    setState({ status: "submitting" });
    const res = await submitLead({
      source: "portal",
      name: get("name"),
      email: get("email"),
      company: get("company"),
      sector: get("sector"),
      city: get("city"),
      message: get("message") || undefined,
      payload: { sites: get("sites"), request: "Energy & Carbon Portal early access" },
    });
    setState(res.ok ? { status: "done" } : { status: "error", message: res.error });
  }

  if (state.status === "done") {
    return (
      <div role="status" className="rounded-2xl border border-line bg-bg-elevated p-8">
        <h3 className="text-2xl font-semibold">You&apos;re on the early-access list.</h3>
        <p className="mt-3 text-muted">
          We&apos;ll be in touch within two working days (IST) to understand your sites and set up your baseline.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-5 rounded-2xl border border-line bg-bg-elevated p-6 sm:grid-cols-2 sm:p-8">
      <Field label="Name" htmlFor="p-name" required>
        <input id="p-name" name="name" required autoComplete="name" className={inputClass} />
      </Field>
      <Field label="Work email" htmlFor="p-email" required>
        <input id="p-email" name="email" type="email" required autoComplete="email" className={inputClass} />
      </Field>
      <Field label="Company" htmlFor="p-company" required>
        <input id="p-company" name="company" required autoComplete="organization" className={inputClass} />
      </Field>
      <Field label="City" htmlFor="p-city" required>
        <input id="p-city" name="city" required autoComplete="address-level2" placeholder="e.g. Mumbai" className={inputClass} />
      </Field>
      <Field label="Sector" htmlFor="p-sector" required>
        <select id="p-sector" name="sector" required defaultValue="" className={inputClass}>
          <option value="" disabled>
            Select…
          </option>
          {SECTORS.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
      </Field>
      <Field label="Number of sites" htmlFor="p-sites" required>
        <select id="p-sites" name="sites" required defaultValue="" className={inputClass}>
          <option value="" disabled>
            Select…
          </option>
          {SITE_COUNTS.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
      </Field>
      <Field label="Anything we should know?" htmlFor="p-message" className="sm:col-span-2" hint="Optional — e.g. meters or BMS you have, reporting you need.">
        <textarea id="p-message" name="message" rows={3} className={inputClass} />
      </Field>
      <div className="sm:col-span-2">
        <Button type="submit" disabled={state.status === "submitting"}>
          {state.status === "submitting" ? "Sending…" : "Request early access"}
        </Button>
        <p className="mt-3 text-xs text-muted" aria-live="polite">
          {state.status === "error" ? (
            <span className="text-poor">{state.message}</span>
          ) : (
            <>
              We use your details only to contact you about the portal. See our{" "}
              <a href="/privacy" className="underline">privacy notice</a>.
            </>
          )}
        </p>
      </div>
    </form>
  );
}
