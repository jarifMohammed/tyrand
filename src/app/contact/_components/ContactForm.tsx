"use client";

import { useState } from "react";
import FadeIn from "../../_components/motion/FadeIn";
import StaggerContainer from "../../_components/motion/StaggerContainer";
import StaggerItem from "../../_components/motion/StaggerItem";
import MagneticButton from "../../_components/motion/MagneticButton";
import { trackLead } from "@/lib/gtag";

type ContactFormData = {
  fullName: string;
  email: string;
  contactReasons: string[];
  budget: number;
  message: string;
};

export default function ContactForm() {
  const [formData, setFormData] = useState<ContactFormData>({
    fullName: "",
    email: "",
    contactReasons: [],
    budget: 1000,
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState("");

  const contactReasonsOptions = [
    "Web Design",
    "Collaboration",
    "Mobile App Design",
    "Mobile App Development",
    "Digital Marketing",
    "AI App",
    "AI Agent",
    "Others",
  ];

  const handleCheckboxChange = (reason: string) => {
    setFormData((prev) => {
      const newReasons = prev.contactReasons.includes(reason)
        ? prev.contactReasons.filter((r) => r !== reason)
        : [...prev.contactReasons, reason];
      return { ...prev, contactReasons: newReasons };
    });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitMessage("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (data.success) {
        trackLead({
          formName: "Agency Contact Inquiry",
          budget: formData.budget,
          reasons: formData.contactReasons,
        });

        setSubmitMessage("Thank you! We have received your inquiry.");
        setFormData({
          fullName: "",
          email: "",
          contactReasons: [],
          budget: 1000,
          message: "",
        });
      } else {
        setSubmitMessage("Could not send your message. Please verify your details and try again.");
      }
    } catch (error) {
      console.error(error);
      setSubmitMessage("Network error while sending. Please email info.tyrand@gmail.com directly.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="border border-neutral-800 py-10 sm:py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <form onSubmit={handleSubmit} className="space-y-10 border border-neutral-800 p-6 sm:p-10">
          {/* Name & Email */}
          <StaggerContainer staggerDelay={0.08} className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            <StaggerItem>
              <div className="border border-neutral-800 bg-neutral-900/50 p-6 sm:p-8">
                <label
                  htmlFor="contact-full-name"
                  className="mb-4 block font-heading text-xl font-normal tracking-tight text-white"
                >
                  Full Name
                </label>

                <input
                  id="contact-full-name"
                  name="fullName"
                  type="text"
                  autoComplete="name"
                  placeholder="Alex Rivera…"
                  required
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  className="w-full border-b border-zinc-700 bg-transparent pb-3 text-lg text-white placeholder:text-stone-500 focus-visible:border-lime-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-400/40"
                />
              </div>
            </StaggerItem>

            <StaggerItem>
              <div className="border border-neutral-800 bg-neutral-900/50 p-6 sm:p-8">
                <label
                  htmlFor="contact-email"
                  className="mb-4 block font-heading text-xl font-normal tracking-tight text-white"
                >
                  Email
                </label>

                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  spellCheck={false}
                  placeholder="alex@company.com…"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full border-b border-zinc-700 bg-transparent pb-3 text-lg text-white placeholder:text-stone-500 focus-visible:border-lime-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-400/40"
                />
              </div>
            </StaggerItem>
          </StaggerContainer>

          {/* Contact Reason */}
          <FadeIn delay={0.1}>
            <div className="border border-neutral-800 bg-neutral-900/50 p-6 sm:p-10">
              <h2 className="mb-8 font-heading text-xl font-normal tracking-tight text-white">
                Why are you contacting us?
              </h2>

              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                {contactReasonsOptions.map((reason) => (
                  <label key={reason} className="flex cursor-pointer items-center gap-3 text-lg text-white">
                    <input
                      type="checkbox"
                      className="h-5 w-5 accent-lime-400 focus-visible:ring-2 focus-visible:ring-lime-400"
                      checked={formData.contactReasons.includes(reason)}
                      onChange={() => handleCheckboxChange(reason)}
                    />
                    {reason}
                  </label>
                ))}
              </div>
            </div>
          </FadeIn>

          {/* Budget */}
          <FadeIn delay={0.15}>
            <div className="border border-neutral-800 bg-neutral-900/50 p-6 sm:p-10">
              <label
                htmlFor="contact-budget"
                className="block font-heading text-xl font-normal tracking-tight text-white"
              >
                Your Budget
              </label>

              <p className="mt-3 text-lg text-neutral-300">
                Slide to indicate your budget range.
              </p>

              <div className="mt-8">
                <input
                  id="contact-budget"
                  name="budget"
                  type="range"
                  min="1000"
                  max="5000"
                  value={formData.budget}
                  onChange={(e) => setFormData({ ...formData, budget: Number(e.target.value) })}
                  className="h-2 w-full cursor-pointer accent-lime-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-400"
                />

                <div className="mt-3 flex justify-between text-white tabular-nums">
                  <span>$1,000</span>
                  <span>${formData.budget.toLocaleString()}</span>
                  <span>$5,000</span>
                </div>
              </div>
            </div>
          </FadeIn>

          {/* Message */}
          <FadeIn delay={0.2}>
            <div className="border border-neutral-800 bg-neutral-900/50 p-6 sm:p-10">
              <label
                htmlFor="contact-message"
                className="mb-4 block font-heading text-xl font-normal tracking-tight text-white"
              >
                Your Message
              </label>

              <textarea
                id="contact-message"
                name="message"
                rows={6}
                placeholder="Tell us what you're building and your target launch…"
                required
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full resize-none border-b border-zinc-700 bg-transparent text-lg text-white placeholder:text-stone-500 focus-visible:border-lime-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-400/40"
              />
            </div>
          </FadeIn>

          {/* Submit Button */}
          <FadeIn delay={0.25}>
            <MagneticButton>
              <button
                type="submit"
                disabled={isSubmitting}
                className="bg-lime-400 px-11 py-4 text-lg font-medium text-zinc-900 transition-colors hover:bg-lime-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#080808] disabled:opacity-50"
              >
                {isSubmitting ? "Submitting…" : "Send Inquiry"}
              </button>
            </MagneticButton>
          </FadeIn>

          {submitMessage && (
            <p aria-live="polite" className="text-lg text-lime-400">
              {submitMessage}
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
