"use client";

import { useEffect, useState, type FormEvent } from "react";
import { ArrowRight, ChevronDown } from "lucide-react";
import { Heading } from "@/components/shared";
import { Button } from "@/components/ui/button";
import { interests } from "@/lib/contact";
import { topics, type Topic } from "@/data/home";

type Feedback = { state: "sending" | "success" | "error"; message: string };

const fieldClasses = "mt-2 block min-h-11 w-full rounded-md border border-edge bg-surface px-3 py-2 text-base font-normal text-ink placeholder:text-muted";

export function ContactSection() {
  const [interest, setInterest] = useState("");
  const [feedback, setFeedback] = useState<Feedback>();

  useEffect(() => {
    function selectTopic(hash: string) {
      if (!hash.startsWith("#contact-")) return;
      const topic = hash.slice("#contact-".length);
      if (Object.hasOwn(topics, topic)) setInterest(topics[topic as Topic]);
    }
    function onHashChange() {
      selectTopic(window.location.hash);
    }
    function onContactLink(event: MouseEvent) {
      if (!(event.target instanceof Element) || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = event.target.closest("a");
      if (link?.origin === window.location.origin && link.pathname === window.location.pathname) selectTopic(link.hash);
    }
    onHashChange();
    window.addEventListener("hashchange", onHashChange);
    document.addEventListener("click", onContactLink);
    return () => {
      window.removeEventListener("hashchange", onHashChange);
      document.removeEventListener("click", onContactLink);
    };
  }, []);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (feedback?.state === "sending") return;
    const form = event.currentTarget;
    setFeedback({ state: "sending", message: "Sending your enquiry…" });
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
        signal: AbortSignal.timeout(15000),
      });
      const { message }: { message: string } = await response.json();
      setFeedback({ state: response.ok ? "success" : "error", message });
      if (response.ok) { form.reset(); setInterest(""); }
    } catch {
      setFeedback({ state: "error", message: "We couldn’t confirm your submission. Please try again." });
    }
  }

  return (
    <section id="contact" className="relative grid gap-8 px-gutter py-16 md:py-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)] lg:gap-16 xl:py-24">
      {Object.keys(topics).map((topic) => <span key={topic} id={`contact-${topic}`} className="absolute top-0 left-0" aria-hidden="true" />)}
      <div>
        <Heading label="Contact AddAuto" title="Tell us what you’re building">
          Share the parts you need, the engineering question you’re working on, or the project you’d like to develop with us.
        </Heading>
      </div>
      <form className="space-y-5 border-t border-edge pt-6 text-sm font-semibold" action="/api/contact" method="post" onSubmit={submit} aria-busy={feedback?.state === "sending"}>
        <div className="grid gap-4 sm:grid-cols-2">
          <label htmlFor="name">Name<input className={fieldClasses} id="name" name="name" autoComplete="name" required minLength={2} maxLength={100} /></label>
          <label htmlFor="email">Email<input className={fieldClasses} id="email" name="email" type="email" autoComplete="email" required maxLength={254} /></label>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <label htmlFor="organization">Organization <span className="font-normal text-muted">(optional)</span><input className={fieldClasses} id="organization" name="organization" autoComplete="organization" maxLength={120} /></label>
          <label htmlFor="interest">Area of interest
            <span className="relative block"><select className={`${fieldClasses} appearance-none pr-9`} id="interest" name="interest" required value={interest} onChange={(event) => setInterest(event.target.value)}>
              <option value="" disabled>Select a topic</option>{interests.map((item) => <option key={item}>{item}</option>)}
            </select><ChevronDown size={16} strokeWidth={1.5} aria-hidden="true" className="pointer-events-none absolute top-3.5 right-3" /></span>
          </label>
        </div>
        <label htmlFor="message" className="block">Message<textarea className={`${fieldClasses} resize-y`} id="message" name="message" required minLength={10} maxLength={2500} rows={5} /></label>
        <div hidden><label htmlFor="website">Leave this field empty</label><input name="website" id="website" tabIndex={-1} autoComplete="off" /></div>
        <Button type="submit" disabled={feedback?.state === "sending"}>Send enquiry <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" /></Button>
        <p role="status" className={`text-sm font-normal ${feedback?.state === "error" ? "text-signal" : "text-copy"}`}>{feedback?.message}</p>
      </form>
    </section>
  );
}
