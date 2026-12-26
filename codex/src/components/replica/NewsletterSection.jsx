import { useState } from "react";
import { subscribeToNewsletter } from "../../services/newsletter";
import { Loader2, CheckCircle2, AlertCircle } from "lucide-react";

export default function NewsletterSection({ source = "homepage", wrapSection = true, className = "" }) {
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(true);
  const [status, setStatus] = useState("idle"); // idle | loading | success | error
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email) {
      setStatus("error");
      setMessage("Please enter your email address.");
      return;
    }

    if (!consent) {
      setStatus("error");
      setMessage("Please confirm agreement to receive updates.");
      return;
    }

    setStatus("loading");
    setMessage("");

    try {
      const response = await subscribeToNewsletter(email, source);
      setStatus("success");
      setMessage(response.message);
      setEmail("");
    } catch (err) {
      setStatus("error");
      setMessage(err?.message || "Failed to subscribe. Please try again later.");
    }
  };

  const content = (
    <div className={`bg-[#090a0d] border border-[#bbf451] rounded-none p-6 sm:p-10 relative ${className}`}>
      <div className="mb-8">
        <span className="text-[11px] font-mono text-[#bbf451] uppercase tracking-wider block mb-3">
          /OCCASIONAL_NOTES
        </span>
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white tracking-tight leading-tight mb-3 font-sans">
          Useful notes, when there’s something worth sharing.
        </h2>
        <p className="text-xs text-neutral-400 font-sans leading-relaxed max-w-2xl">
          A low-volume digest on product systems, interfaces, and technical work. Your email stays in Boluwatife’s private portfolio list—no third-party tracking.
        </p>
      </div>

      <form className="space-y-4" onSubmit={handleSubmit}>
        <div className="flex flex-col sm:flex-row items-stretch sm:items-end gap-4 sm:gap-6">
          <div className="flex-1 border-b border-[#27272a] pb-2">
            <input
              className="w-full bg-transparent border-none p-0 text-sm font-mono text-neutral-300 placeholder:text-neutral-600 focus:outline-none focus:ring-0 disabled:opacity-50"
              placeholder="you@example.com"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={status === "loading" || status === "success"}
              required
            />
          </div>
          <button
            className="px-6 py-3 bg-[#bbf451] text-black font-mono font-medium text-xs sm:text-sm tracking-tight rounded-none hover:bg-[#a3e635] disabled:opacity-60 disabled:cursor-not-allowed transition-all whitespace-nowrap shrink-0 flex items-center justify-center gap-2 cursor-pointer"
            type="submit"
            disabled={status === "loading" || status === "success"}
          >
            {status === "loading" && <Loader2 className="w-4 h-4 animate-spin" />}
            {status === "success" ? "Subscribed" : "Join the notes"}
          </button>
        </div>

        <div className="flex items-center space-x-2 text-[10px] text-neutral-500 font-mono pt-1">
          <input
            checked={consent}
            onChange={(e) => setConsent(e.target.checked)}
            className="rounded-none bg-[#111318] border border-[#27272a] text-[#bbf451] focus:ring-0 w-3.5 h-3.5 cursor-pointer"
            id={`consent-notes-${source}`}
            type="checkbox"
            disabled={status === "loading" || status === "success"}
          />
          <label htmlFor={`consent-notes-${source}`} className="cursor-pointer">
            I agree to receive occasional portfolio and writing updates at this address.
          </label>
        </div>

        {/* Feedback Messages */}
        {status === "success" && (
          <div className="flex items-center gap-2 text-xs font-mono text-[#bbf451] bg-[#bbf451]/10 border border-[#bbf451]/30 p-3 mt-3">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{message}</span>
          </div>
        )}

        {status === "error" && (
          <div className="flex items-center gap-2 text-xs font-mono text-red-400 bg-red-950/20 border border-red-500/30 p-3 mt-3">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{message}</span>
          </div>
        )}
      </form>
    </div>
  );

  if (!wrapSection) {
    return content;
  }

  return (
    <section className="py-20 border-b border-brand-cardBorder/60">
      {content}
    </section>
  );
}
