"use client";

import { useState, type FormEvent } from "react";
import { submitTicket } from "@/app/tickets/actions";
import { isValidEmail } from "@/lib/email";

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
  soldOut = false,
}: {
  night: string | null;
  nightId: string | null;
  soldOut?: boolean;
}) {
  const [status, setStatus] = useState<
    "idle" | "sending" | "sent" | "error" | "soldOut" | "duplicate" | "invalidEmail"
  >("idle");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;

    const formData = new FormData(event.currentTarget);
    const email = formData.get("email");
    if (typeof email !== "string" || !isValidEmail(email.trim())) {
      setStatus("invalidEmail");
      return;
    }

    setStatus("sending");
    const result = await submitTicket(formData);
    if (result.ok) setStatus("sent");
    else if ("soldOut" in result && result.soldOut) setStatus("soldOut");
    else if ("duplicate" in result && result.duplicate) setStatus("duplicate");
    else if ("invalidEmail" in result && result.invalidEmail) setStatus("invalidEmail");
    else setStatus("error");
  }

  if (soldOut || status === "soldOut") {
    return <p className="mt-8 font-mono text-[12px] tracking-[0.42em] uppercase">Sold out</p>;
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
      {status === "duplicate" ? (
        <p className="font-mono text-[11px] tracking-[0.18em] uppercase">
          This number has already been used.
        </p>
      ) : null}
      {status === "invalidEmail" ? (
        <p className="font-mono text-[11px] tracking-[0.18em] uppercase">
          Use a valid email address.
        </p>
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
