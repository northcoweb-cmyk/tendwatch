"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRightIcon, CheckIcon, WarningCircleIcon } from "@phosphor-icons/react";
import { cn } from "@/lib/utils";
import { Magnetic } from "@/components/site/magnetic";

type Status = "idle" | "loading" | "done" | "error";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const spring = { type: "spring" as const, stiffness: 100, damping: 20 };

export function WaitlistForm({ className, id = "waitlist" }: { className?: string; id?: string }) {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const [expanded, setExpanded] = useState(false);
  const [platform, setPlatform] = useState<"iphone" | "android">("iphone");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const email = String(data.get("email") || "").trim();

    if (!EMAIL_RE.test(email)) {
      setStatus("error");
      setError("Enter a valid email, like name@domain.com.");
      return;
    }

    setStatus("loading");
    setError("");
    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          platform,
          useCase: data.get("useCase"),
          company: data.get("company"), // honeypot
        }),
      });
      const json = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) throw new Error(json.error || "Something went wrong. Try again.");
      setStatus("done");
      form.reset();
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Something went wrong. Try again.");
    }
  }

  return (
    <div className={cn("w-full max-w-md", className)}>
      <AnimatePresence mode="wait" initial={false}>
        {status === "done" ? (
          <motion.div
            key="done"
            initial={{ opacity: 0, y: 8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={spring}
            className="flex items-center gap-3 rounded-2xl border border-zinc-200 bg-white p-4"
            role="status"
          >
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-accent/15 text-accent">
              <CheckIcon size={18} weight="bold" />
            </span>
            <div>
              <p className="text-[15px] font-medium">You&apos;re on the list.</p>
              <p className="text-[13px] text-muted">We&apos;ll email you when early access opens.</p>
            </div>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            id={id}
            onSubmit={onSubmit}
            noValidate
            exit={{ opacity: 0, y: -8 }}
            className="relative grid grid-cols-[minmax(0,1fr)] gap-2"
          >
            <label htmlFor={`${id}-email`} className="text-[13px] font-medium text-ink">
              Email
            </label>
            <div className="flex gap-2">
              <input
                id={`${id}-email`}
                name="email"
                type="email"
                autoComplete="email"
                placeholder="you@domain.com"
                aria-invalid={status === "error"}
                aria-describedby={`${id}-help`}
                onFocus={() => setExpanded(true)}
                onChange={() => status === "error" && setStatus("idle")}
                className={cn(
                  "h-12 min-w-0 flex-1 rounded-full border bg-white px-5 text-[15px] text-ink outline-none transition-colors placeholder:text-zinc-400",
                  status === "error" ? "border-red-400 focus:border-red-500" : "border-zinc-300 focus:border-ink",
                )}
              />
              <Magnetic strength={0.18}>
                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="group relative inline-flex h-12 shrink-0 items-center gap-1.5 overflow-hidden rounded-full bg-ink px-5 text-[14px] font-medium text-white transition-transform duration-200 active:scale-[0.98] disabled:cursor-wait"
                >
                  {status === "loading" ? (
                    <>
                      <span className="relative z-10">Joining</span>
                      <span className="absolute inset-0 -translate-x-full animate-[shimmer_1.2s_infinite] bg-gradient-to-r from-transparent via-white/20 to-transparent" />
                    </>
                  ) : (
                    <>
                      Join
                      <ArrowRightIcon size={15} weight="bold" className="transition-transform group-hover:translate-x-0.5" />
                    </>
                  )}
                </button>
              </Magnetic>
            </div>

            {status === "error" ? (
              <p className="flex items-center gap-1.5 text-[13px] text-red-600" role="alert">
                <WarningCircleIcon size={15} weight="bold" />
                {error}
              </p>
            ) : (
              <p id={`${id}-help`} className="text-[13px] text-muted">
                Early access will be limited. No payment, no spam.
              </p>
            )}

            {/* Honeypot */}
            <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
              <label>
                Company
                <input name="company" type="text" tabIndex={-1} autoComplete="off" />
              </label>
            </div>

            <AnimatePresence initial={false}>
              {expanded ? (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={spring}
                  className="overflow-hidden"
                >
                  <div className="grid grid-cols-[minmax(0,1fr)] gap-4 pt-3 sm:grid-cols-[auto_minmax(0,1fr)]">
                    <fieldset className="grid gap-2">
                      <legend className="mb-2 text-[13px] font-medium text-ink">Phone</legend>
                      <div className="inline-flex rounded-full border border-zinc-300 p-1">
                        {(["iphone", "android"] as const).map((p) => (
                          <button
                            key={p}
                            type="button"
                            onClick={() => setPlatform(p)}
                            aria-pressed={platform === p}
                            className="relative rounded-full px-4 py-1.5 text-[13px]"
                          >
                            {platform === p ? (
                              <motion.span
                                layoutId={`${id}-platform`}
                                className="absolute inset-0 rounded-full bg-tile"
                                transition={spring}
                              />
                            ) : null}
                            <span className={cn("relative", platform === p ? "text-ink" : "text-muted")}>
                              {p === "iphone" ? "iPhone" : "Android"}
                            </span>
                          </button>
                        ))}
                      </div>
                    </fieldset>
                    <div className="grid gap-2">
                      <label htmlFor={`${id}-usecase`} className="text-[13px] font-medium text-ink">
                        What would you use it for? <span className="font-normal text-muted">Optional</span>
                      </label>
                      <input
                        id={`${id}-usecase`}
                        name="useCase"
                        type="text"
                        maxLength={280}
                        placeholder="Work agents, travel, sleep..."
                        className="h-10 rounded-full border border-zinc-300 bg-white px-4 text-[14px] outline-none placeholder:text-zinc-400 focus:border-ink"
                      />
                    </div>
                  </div>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
