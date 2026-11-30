"use client";

import { useState, type FormEvent } from "react";
import { submitTicket } from "@/app/tickets/actions";

const labelClass = "font-mono text-[11px] tracking-[0.28em] uppercase";
const inputClass =
  "mt-2 w-full border border-white bg-transparent px-3 py-2 text-base text-white outline-none";

function Field({
  id,
  label,
  type,
  autoComplete,
}: {
  id: string;
  label: string;
  type: string;
  autoComplete: string;
}) {
  return (
    <label htmlFor={id} className={`block ${labelClass}`}>
      {label}
      <input
        id={id}
        name={id}
        type={type}
        autoComplete={autoComplete}
        required
        className={inputClass}
      />
    </label>
  );
}

export function TicketForm({
  night,
  nightId,
}: {
  night: string | null;
  nightId: string | null;
}) {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;

    setStatus("sending");
    const result = await submitTicket(new FormData(event.currentTarget));
    setStatus(result.ok ? "sent" : "error");
  }

  if (status === "sent") {
    return (
      <div className="mt-8">
        <div className="font-mono text-[12px] leading-[1.6] tracking-[0.18em] uppercase">
          <p>Thank you.</p>
          {night ? <p className="mt-3">{night}</p> : null}
        </div>
        <address className="-ml-5 mt-16 w-[calc(100%+2.5rem)] text-center font-mono text-[12px] tracking-[0.42em] uppercase not-italic md:-ml-[75px] md:w-[calc(100%+75px)]">
          <p className="pl-[0.42em]">20 St John’s terrace</p>
          <p className="mt-4 pl-[0.42em] text-center">LS3 1DY</p>
        </address>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="mt-8 max-w-md space-y-5">
      <input type="hidden" name="night" value={nightId ?? ""} />
      <Field id="first-name" label="First Name" type="text" autoComplete="given-name" />
      <Field id="last-name" label="Last Name" type="text" autoComplete="family-name" />
      <Field id="email" label="Email" type="email" autoComplete="email" />
      <Field id="telephone" label="Telephone number" type="tel" autoComplete="tel" />
      {status === "error" ? (
        <p className="font-mono text-[11px] tracking-[0.18em] uppercase">Try again.</p>
      ) : null}
      <button
        type="submit"
        disabled={status === "sending"}
        className="border border-white px-8 py-3 font-mono text-[11px] tracking-[0.28em] uppercase transition-colors duration-300 hover:bg-white hover:text-black disabled:opacity-40"
      >
        Submit
      </button>
    </form>
  );
}
