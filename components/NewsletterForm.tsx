"use client";

import { useState } from "react";
import { NEWSLETTER_FORM_URL } from "@/lib/constants";

type Status = "idle" | "sending" | "done" | "error";

/**
 * Email sign-up that sends straight to the TAG SAYS. list in Kit.
 * Kit then emails the person a "confirm your subscription" link.
 */
export function NewsletterForm({
  id,
  buttonLabel = "Keep Me Posted",
  dark = false,
}: {
  id: string;
  buttonLabel?: string;
  dark?: boolean;
}) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || status === "sending") return;
    setStatus("sending");
    setMessage("");
    try {
      const body = new FormData();
      body.append("email_address", email.trim());
      const res = await fetch(NEWSLETTER_FORM_URL, {
        method: "POST",
        body,
        headers: { Accept: "application/json" },
      });
      const data = await res.json().catch(() => null);
      if (res.ok && data?.status === "success") {
        setStatus("done");
        return;
      }
      setStatus("error");
      setMessage(
        data?.errors?.messages?.[0] ?? "That didn't go through. Please try again."
      );
    } catch {
      setStatus("error");
      setMessage("That didn't go through. Please try again.");
    }
  };

  const border = dark ? "border-paper" : "border-ink";
  const button = dark
    ? "bg-paper text-ink hover:bg-paper/85"
    : "bg-ink text-paper hover:bg-ink/85";
  const muted = dark ? "text-paper/70" : "text-muted";

  if (status === "done") {
    return (
      <p className={muted} role="status">
        Almost there. Check your inbox and tap the link to confirm.
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate={false}>
      <label htmlFor={id} className="sr-only">
        Email address
      </label>
      <div className={`flex border ${border}`}>
        <input
          id={id}
          type="email"
          required
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@email.com"
          className="w-full min-w-0 px-3 py-2 bg-transparent outline-none placeholder:opacity-60"
        />
        <button
          type="submit"
          disabled={status === "sending"}
          className={`shrink-0 px-4 py-2 font-medium transition-colors disabled:opacity-60 ${button}`}
        >
          {status === "sending" ? "Sending…" : buttonLabel}
        </button>
      </div>
      {status === "error" && (
        <p className="mt-2 text-xs text-red-600" role="alert">
          {message}
        </p>
      )}
    </form>
  );
}
