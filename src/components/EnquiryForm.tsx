"use client";

import { useState } from "react";
import { forms, validate, type Field, type FormKind } from "@/lib/forms";
import { company } from "@/data/site";

const input =
  "w-full rounded-lg border border-line bg-white px-4 py-3 text-sm text-ink placeholder:text-muted/70 focus:border-brand-600 focus:ring-2 focus:ring-brand-600/15 focus:outline-none aria-[invalid=true]:border-red-500";

type Status = { state: "idle" | "sending" | "sent" | "error"; message?: string };

export function EnquiryForm({ kind, showTitle = true }: { kind: FormKind; showTitle?: boolean }) {
  const form = forms[kind];
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<Status>({ state: "idle" });

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const el = e.currentTarget;
    const fd = new FormData(el);
    const data: Record<string, unknown> = {};
    for (const f of form.fields as Field[]) data[f.name] = f.type === "checkbox" ? fd.get(f.name) === "on" : (fd.get(f.name) ?? "");
    const { errors } = validate(kind, data);
    setErrors(errors);
    if (Object.keys(errors).length) {
      el.querySelector<HTMLElement>(`[name="${Object.keys(errors)[0]}"]`)?.focus();
      return;
    }
    setStatus({ state: "sending" });
    try {
      const res = await fetch("/api/enquiry/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ kind, website: fd.get("website"), ...data }),
      });
      const body = await res.json().catch(() => ({}));
      if (res.ok) {
        setStatus({ state: "sent" });
        el.reset();
      } else {
        if (body.errors) setErrors(body.errors);
        setStatus({ state: "error", message: body.message });
      }
    } catch {
      setStatus({ state: "error" });
    }
  }

  if (status.state === "sent") {
    return (
      <div role="status" className="rounded-2xl border border-brand-600/20 bg-brand-50 p-8 text-ink">
        <h2 className="text-xl font-semibold">Thank you – we have received your message.</h2>
        <p className="mt-2 text-muted">Our team will get back to you shortly.</p>
        <button type="button" onClick={() => setStatus({ state: "idle" })} className="btn-outline mt-6">
          Send another
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="rounded-2xl border border-line bg-white p-6 shadow-[0_10px_40px_rgba(0,30,71,0.06)] md:p-8">
      {showTitle && <h2 className="mb-6 text-xl font-semibold">{form.title}</h2>}
      <div className="grid gap-5 sm:grid-cols-2">
        {(form.fields as Field[]).map((f) => {
          const id = `${kind}-${f.name}`;
          const err = errors[f.name];
          const common = {
            id,
            name: f.name,
            "aria-invalid": err ? true : undefined,
            "aria-describedby": err ? `${id}-err` : undefined,
            required: f.required,
          };
          const label = (
            <span className="mb-1.5 block text-sm font-semibold text-ink">
              {f.label}
              {f.required && f.type !== "checkbox" && <span className="text-red-600"> *</span>}
            </span>
          );
          let control: React.ReactNode;
          if (f.type === "textarea") control = <textarea {...common} rows={5} placeholder={f.placeholder} className={input} />;
          else if (f.type === "select")
            control = (
              <select {...common} defaultValue="" className={`${input} appearance-none bg-[url('data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%2024%2024%22%20fill=%22none%22%20stroke=%22%23111%22%20stroke-width=%222%22%3E%3Cpath%20d=%22m6%209%206%206%206-6%22/%3E%3C/svg%3E')] bg-[length:1rem] bg-[right_1rem_center] bg-no-repeat pr-10`}>
                <option value="" disabled>
                  Select…
                </option>
                {f.options!.map((o) => (
                  <option key={o}>{o}</option>
                ))}
              </select>
            );
          else if (f.type === "radio")
            return (
              <fieldset key={f.name} className="sm:col-span-2" aria-describedby={err ? `${id}-err` : undefined}>
                <legend className="mb-2 text-sm font-semibold text-ink">
                  {f.label}
                  {f.required && <span className="text-red-600"> *</span>}
                </legend>
                <div className="flex flex-wrap gap-x-6 gap-y-2">
                  {f.options!.map((o) => (
                    <label key={o} className="flex items-center gap-2 text-sm">
                      <input type="radio" name={f.name} value={o} className="size-4 accent-brand-600" />
                      {o}
                    </label>
                  ))}
                </div>
                {err && <p id={`${id}-err`} className="mt-1 text-xs text-red-600">{err}</p>}
              </fieldset>
            );
          else if (f.type === "checkbox")
            return (
              <div key={f.name} className="sm:col-span-2">
                <label className="flex items-start gap-3 text-sm">
                  <input type="checkbox" {...common} className="mt-0.5 size-4 accent-brand-600" />
                  {f.label}
                </label>
                {err && <p id={`${id}-err`} className="mt-1 text-xs text-red-600">{err}</p>}
              </div>
            );
          else control = <input {...common} type={f.type} placeholder={f.placeholder} autoComplete={f.autoComplete} className={input} />;
          return (
            <label key={f.name} htmlFor={id} className={f.half ? "" : "sm:col-span-2"}>
              {label}
              {control}
              {err && <span id={`${id}-err`} className="mt-1 block text-xs text-red-600">{err}</span>}
            </label>
          );
        })}
        {/* Honeypot: hidden from people, filled in by bots. */}
        <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      </div>
      {status.state === "error" && (
        <p role="alert" className="mt-5 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">
          {status.message ?? "Sorry, your message could not be sent."} You can also email us at{" "}
          <a href={`mailto:${company.email}`} className="font-semibold underline">
            {company.email}
          </a>{" "}
          or call {company.phone}.
        </p>
      )}
      <button type="submit" disabled={status.state === "sending"} className="btn-primary mt-6 disabled:opacity-60">
        {status.state === "sending" ? "Sending…" : form.submit}
      </button>
    </form>
  );
}
