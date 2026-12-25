"use client";

import { useState, FormEvent } from "react";
import { db } from "@/lib/firebase";
import { collection, addDoc } from "firebase/firestore";
import {
  Send,
  CheckCircle2,
  AlertCircle,
  RefreshCw,
  MessageCircle,
  Phone,
  Mail,
} from "lucide-react";
import {
  ALL_SERVICES,
  TAXSOLVER_EMAIL,
  TAXSOLVER_PHONE_DISPLAY,
  getWhatsAppLink,
} from "@/lib/services";

interface ConsultationEnquiryFormProps {
  defaultService?: string;
  compact?: boolean;
}

export default function ConsultationEnquiryForm({
  defaultService = "GST Registration",
  compact = false,
}: ConsultationEnquiryFormProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [selectedService, setSelectedService] = useState(defaultService);
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // honeypot spam trap

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;

    setIsSubmitting(true);
    setError(null);

    try {
      const payload = {
        name: name.trim(),
        phone: phone.trim(),
        email: email.trim().toLowerCase(),
        subject: `Service Consultation: ${selectedService}`,
        service: selectedService,
        message: message.trim() || `Consultation request for ${selectedService}`,
        createdAt: new Date().toISOString(),
        source: "service_consultation",
      };

      await addDoc(collection(db, "offline_leads"), payload);

      // Fire Resend email notification (non-blocking if email service isn't configured yet)
      fetch("/api/send-enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...payload, website }),
      }).catch((err) => console.error("Email notification error:", err));

      setIsSuccess(true);
      setName("");
      setPhone("");
      setEmail("");
      setMessage("");
      setWebsite("");
    } catch (err) {
      console.error("Error submitting consultation enquiry:", err);
      setError(
        "Unable to submit right now. Please try WhatsApp or call us directly."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/5 p-6 sm:p-8 text-center space-y-4">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
          <CheckCircle2 className="h-6 w-6" />
        </div>
        <h3 className="text-lg font-bold text-foreground">
          Consultation Request Received
        </h3>
        <p className="text-sm text-muted-foreground max-w-md mx-auto">
          Thank you for reaching out. Our tax team will contact you shortly to discuss{" "}
          <span className="font-semibold text-foreground">{selectedService}</span>.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={() => setIsSuccess(false)}
            className="inline-flex h-10 items-center justify-center rounded-lg border border-border bg-card px-4 text-xs font-semibold text-foreground hover:bg-muted transition-colors cursor-pointer"
          >
            Submit another enquiry
          </button>
          <a
            href={getWhatsAppLink(selectedService)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-emerald-600 px-4 text-xs font-semibold text-white hover:bg-emerald-700 transition-colors"
          >
            <MessageCircle className="h-4 w-4" />
            Chat on WhatsApp
          </a>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`grid gap-6 ${
        compact ? "grid-cols-1" : "lg:grid-cols-[1fr_340px] lg:gap-8"
      }`}
    >
      <form
        onSubmit={handleSubmit}
        className="rounded-2xl border border-border bg-card p-5 sm:p-7 space-y-4"
      >
        {/* Honeypot anti-spam field */}
        <input
          type="text"
          name="website"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          className="hidden"
        />
        <div className="grid sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label
              htmlFor="consult-name"
              className="block text-xs font-semibold text-foreground"
            >
              Full Name *
            </label>
            <input
              id="consult-name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Rajesh Sharma"
              className="w-full h-10 rounded-lg border border-input bg-background px-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </div>
          <div className="space-y-1.5">
            <label
              htmlFor="consult-phone"
              className="block text-xs font-semibold text-foreground"
            >
              Phone / WhatsApp Number *
            </label>
            <input
              id="consult-phone"
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+91 98XXXXXXXX"
              className="w-full h-10 rounded-lg border border-input bg-background px-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label
              htmlFor="consult-email"
              className="block text-xs font-semibold text-foreground"
            >
              Email Address
            </label>
            <input
              id="consult-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@company.com"
              className="w-full h-10 rounded-lg border border-input bg-background px-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </div>
          <div className="space-y-1.5">
            <label
              htmlFor="consult-service"
              className="block text-xs font-semibold text-foreground"
            >
              Service Required
            </label>
            <select
              id="consult-service"
              value={selectedService}
              onChange={(e) => setSelectedService(e.target.value)}
              className="w-full h-10 rounded-lg border border-input bg-background px-3 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            >
              {ALL_SERVICES.map((svc) => (
                <option key={`${svc.category}/${svc.slug}`} value={svc.shortTitle}>
                  {svc.shortTitle}
                </option>
              ))}
              <option value="General Tax Consultation">
                General Tax Consultation
              </option>
            </select>
          </div>
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="consult-message"
            className="block text-xs font-semibold text-foreground"
          >
            Brief Requirement (Optional)
          </label>
          <textarea
            id="consult-message"
            rows={3}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Tell us about your business type, notice deadline, or questions..."
            className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring resize-y"
          />
        </div>

        {error && (
          <div className="flex items-start gap-2 rounded-lg border border-destructive/30 bg-destructive/10 p-3 text-xs text-destructive">
            <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full sm:w-auto inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-primary px-6 text-sm font-semibold text-primary-foreground shadow hover:bg-primary/90 disabled:opacity-60 transition-colors cursor-pointer"
        >
          {isSubmitting ? (
            <>
              <RefreshCw className="h-4 w-4 animate-spin" />
              Submitting...
            </>
          ) : (
            <>
              <Send className="h-4 w-4" />
              Book Free Consultation
            </>
          )}
        </button>
      </form>

      {!compact && (
        <div className="rounded-2xl border border-border bg-muted/40 p-6 flex flex-col justify-between gap-6">
          <div className="space-y-3">
            <h3 className="text-base font-bold text-foreground">
              Prefer a direct conversation?
            </h3>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              Reach our compliance team Monday through Saturday, 9:00 AM to 7:00 PM IST for quick clarification on documents, eligibility, or timelines.
            </p>
          </div>

          <div className="space-y-3">
            <a
              href={getWhatsAppLink(selectedService)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3.5 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-500/15 transition-colors"
            >
              <MessageCircle className="h-5 w-5 shrink-0" />
              <div>
                <p className="text-xs font-bold">WhatsApp Us</p>
                <p className="text-[11px] opacity-80">Quick response on chat</p>
              </div>
            </a>

            <a
              href={`tel:+919310069214`}
              className="flex items-center gap-3 rounded-xl border border-border bg-card p-3.5 text-foreground hover:border-primary/40 transition-colors"
            >
              <Phone className="h-4 w-4 text-muted-foreground shrink-0" />
              <div>
                <p className="text-xs font-bold">{TAXSOLVER_PHONE_DISPLAY}</p>
                <p className="text-[11px] text-muted-foreground">Call our team</p>
              </div>
            </a>

            <a
              href={`mailto:${TAXSOLVER_EMAIL}`}
              className="flex items-center gap-3 rounded-xl border border-border bg-card p-3.5 text-foreground hover:border-primary/40 transition-colors"
            >
              <Mail className="h-4 w-4 text-muted-foreground shrink-0" />
              <div>
                <p className="text-xs font-bold">{TAXSOLVER_EMAIL}</p>
                <p className="text-[11px] text-muted-foreground">Email documents</p>
              </div>
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
