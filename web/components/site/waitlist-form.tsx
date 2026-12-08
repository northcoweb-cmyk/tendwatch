"use client";

import { useState } from "react";
import { ArrowRight, Check, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

type Status = "idle" | "loading" | "done" | "error";

export function WaitlistForm({
  className,
  id = "waitlist",
}: {
  className?: string;
  id?: string;
}) {
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");
  const [expanded, setExpanded] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    setStatus("loading");
    setMessage("");

    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: data.get("email"),
          platform: data.get("platform"),
          useCase: data.get("useCase"),
          company: data.get("company"), // honeypot
        }),
      });
      const json = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) throw new Error(json.error || "Something went wrong. Try again.");
      setStatus("done");
      setMessage("You're on the list. We'll be in touch.");
      form.reset();
    } catch (err) {
      setStatus("error");
      setMessage(err instanceof Error ? err.message : "Something went wrong. Try again.");
    }
  }

  if (status === "done") {
    return (
      <div className={cn("flex items-center justify-center gap-3", className)} role="status">
        <span className="grid h-8 w-8 place-items-center rounded-full bg-ink text-white">
          <Check size={16} />
        </span>
        <p className="text-[15px]">{message}</p>
      </div>
    );
  }

  return (
    <form id={id} onSubmit={onSubmit} className={cn("relative w-full max-w-md", className)} noValidate>
      <div className="flex items-center gap-2 rounded-full border border-hairline bg-white p-1.5 pl-5 shadow-[0_1px_2px_rgba(0,0,0,0.04)] transition-colors focus-within:border-ink/40">
        <label htmlFor={`${id}-email`} className="sr-only">
          Email
        </label>
        <input
          id={`${id}-email`}
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="Your email"
          onFocus={() => setExpanded(true)}
          className="min-w-0 flex-1 bg-transparent text-[15px] text-ink placeholder:text-muted outline-none"
        />
        <button
          type="submit"
          disabled={status === "loading"}
          className="group inline-flex shrink-0 items-center gap-1.5 rounded-full bg-ink px-5 py-2.5 text-[14px] font-medium text-white transition-all hover:bg-black active:scale-[0.98] disabled:opacity-70"
        >
          {status === "loading" ? (
            <Loader2 size={16} className="animate-spin" />
          ) : (
            <>
              Join the waitlist
              <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" />
            </>
          )}
        </button>
      </div>

      {/* Honeypot */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          Company
          <input name="company" type="text" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div
        className={cn(
          "grid transition-all duration-500 ease-out",
          expanded ? "mt-2.5 grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
        )}
      >
        <div className="overflow-hidden">
          <div className="flex flex-col gap-2 sm:flex-row">
            <label className="sr-only" htmlFor={`${id}-platform`}>
              Phone
            </label>
            <select
              id={`${id}-platform`}
              name="platform"
              defaultValue="iphone"
              className="rounded-full border border-hairline bg-white px-4 py-2.5 text-sm text-ink outline-none focus:border-ink/40"
            >
              <option value="iphone">iPhone</option>
              <option value="android">Android</option>
            </select>
            <label className="sr-only" htmlFor={`${id}-usecase`}>
              What would you use it for? (optional)
            </label>
            <input
              id={`${id}-usecase`}
              name="useCase"
              type="text"
              maxLength={280}
              placeholder="What would you use it for? (optional)"
              className="min-w-0 flex-1 rounded-full border border-hairline bg-white px-4 py-2.5 text-sm text-ink placeholder:text-muted outline-none focus:border-ink/40"
            />
          </div>
        </div>
      </div>

      <p
        className={cn("mt-3 text-center text-[12px]", status === "error" ? "text-red-600" : "text-muted")}
        aria-live="polite"
      >
        {message || "Early access will be limited. No payment, no spam."}
      </p>
    </form>
  );
}
