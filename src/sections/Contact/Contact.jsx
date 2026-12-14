import { useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  FiSend,
  FiMail,
  FiMapPin,
  FiCheckCircle,
  FiGithub,
  FiLinkedin,
  FiAlertCircle,
} from "react-icons/fi";

import Container from "../../components/Container/Container";
import SectionTitle from "../../components/SectionTitle/SectionTitle";
import GlassCard from "../../components/GlassCard/GlassCard";
import Button from "../../components/Button/Button";
import SocialIcons from "../../components/SocialIcons/SocialIcons";
import AuroraBackground from "../../components/AuroraBackground/AuroraBackground";

import { owner, socialLinks } from "../../data/portfolioData";

const initialForm = {
  name: "",
  email: "",
  message: "",
  botcheck: "",
};

const WEB3FORMS_ACCESS_KEY = (
  import.meta.env.VITE_WEB3FORMS_ACCESS_KEY ?? ""
).trim();

function Contact() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | submitting | success | error
  const [errorMessage, setErrorMessage] = useState("");
  const mountedAtRef = useRef(Date.now());
  const lastSubmittedAtRef = useRef(0);

  const githubLink = socialLinks.find((s) => s.id === "github");
  const linkedinLink = socialLinks.find((s) => s.id === "linkedin");

  const validate = () => {
    const next = {};
    const trimmedName = form.name.trim();
    const trimmedEmail = form.email.trim();
    const trimmedMessage = form.message.trim();

    if (!trimmedName) {
      next.name = "Please enter your name.";
    } else if (trimmedName.length < 2) {
      next.name = "Name must be at least 2 characters.";
    }

    if (!trimmedEmail) {
      next.email = "Please enter your email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmedEmail)) {
      next.email = "Please enter a valid email address.";
    }

    if (!trimmedMessage) {
      next.message = "Please enter a message.";
    } else if (trimmedMessage.length < 10) {
      next.message = "Please write at least 10 characters.";
    } else if (trimmedMessage.length > 2000) {
      next.message = "Message cannot exceed 2000 characters.";
    }

    return next;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: undefined,
      }));
    }

    if (status === "error") {
      setStatus("idle");
      setErrorMessage("");
    }
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      `Portfolio Inquiry from ${form.name.trim() || "Visitor"}`
    );
    const body = encodeURIComponent(
      `Name: ${form.name.trim()}\nEmail: ${form.email.trim()}\n\n${form.message.trim()}`
    );
    return `mailto:${owner.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Spam protection: honeypot check & rapid-submit guard
    if (form.botcheck) {
      return;
    }

    const now = Date.now();
    if (now - mountedAtRef.current < 1200) {
      setStatus("error");
      setErrorMessage("Please take a moment before submitting the form.");
      return;
    }

    if (now - lastSubmittedAtRef.current < 15000) {
      setStatus("error");
      setErrorMessage(
        "Please wait a few seconds before sending another message."
      );
      return;
    }

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    if (!WEB3FORMS_ACCESS_KEY) {
      setStatus("error");
      setErrorMessage(
        "Direct form delivery is not configured in this environment. Please use your email app below or write directly to " +
          owner.email +
          "."
      );
      return;
    }

    setStatus("submitting");
    setErrorMessage("");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          name: form.name.trim(),
          email: form.email.trim(),
          message: form.message.trim(),
          subject: `New Portfolio Contact Message from ${form.name.trim()}`,
          botcheck: false,
        }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        lastSubmittedAtRef.current = Date.now();
        setStatus("success");
        setForm(initialForm);
        setErrors({});
      } else {
        setStatus("error");
        setErrorMessage(
          data?.message ||
            "Unable to deliver your message right now. Please try emailing me directly."
        );
      }
    } catch {
      setStatus("error");
      setErrorMessage(
        "Network error while sending your message. Please try again or email me directly."
      );
    }
  };

  return (
    <section
      id="contact"
      className="relative py-20 sm:py-28"
      aria-label="Contact"
    >
      <AuroraBackground variant="section" className="opacity-50" />

      <Container className="relative z-10">
        <SectionTitle
          eyebrow="Contact"
          title="Have a project or role in mind? Let's connect"
          highlight="Let's connect"
          align="center"
          className="mx-auto"
        />

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-[0.88fr_1.12fr]">
          {/* ================= LEFT CONTACT INFO ================= */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.55 }}
          >
            <GlassCard
              interactive={false}
              className="flex h-full flex-col justify-between p-5 sm:p-7"
            >
              <div>
                <h3 className="text-xl font-semibold text-text-primary sm:text-2xl">
                  Let&rsquo;s build something impactful together.
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-text-secondary sm:text-base">
                  Open to full-stack software engineering internships, entry-level
                  developer opportunities, and collaborative AI or web projects.
                </p>

                <div className="mt-7 space-y-4">
                  <a
                    href={`mailto:${owner.email}`}
                    className="flex items-center gap-3 break-all text-sm text-text-secondary transition-colors hover:text-primary"
                  >
                    <span className="glass-surface flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-primary">
                      <FiMail className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span>{owner.email}</span>
                  </a>

                  {githubLink && (
                    <a
                      href={githubLink.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 text-sm text-text-secondary transition-colors hover:text-primary"
                    >
                      <span className="glass-surface flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-primary">
                        <FiGithub className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <span>{githubLink.handle}</span>
                    </a>
                  )}

                  {linkedinLink && (
                    <a
                      href={linkedinLink.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 text-sm text-text-secondary transition-colors hover:text-primary"
                    >
                      <span className="glass-surface flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-primary">
                        <FiLinkedin className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <span>{linkedinLink.handle}</span>
                    </a>
                  )}

                  <div className="flex items-center gap-3 text-sm text-text-secondary">
                    <span className="glass-surface flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-primary">
                      <FiMapPin className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span>{owner.location}</span>
                  </div>
                </div>
              </div>

              <div className="mt-8 border-t border-border-glass pt-6">
                <p className="mb-3 text-xs uppercase tracking-wide text-text-muted">
                  Social profiles
                </p>
                <SocialIcons />
              </div>
            </GlassCard>
          </motion.div>

          {/* ================= CONTACT FORM ================= */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.55, delay: 0.08 }}
          >
            <GlassCard interactive={false} className="p-5 sm:p-7">
              {status === "success" ? (
                <div
                  role="status"
                  className="flex min-h-[340px] flex-col items-center justify-center text-center"
                >
                  <FiCheckCircle
                    className="h-12 w-12 text-success"
                    aria-hidden="true"
                  />

                  <h3 className="mt-4 text-xl font-semibold text-text-primary">
                    Message sent
                  </h3>

                  <p className="mt-2 max-w-sm text-sm text-text-secondary">
                    Thanks for reaching out &mdash; I&rsquo;ll get back to you
                    as soon as possible.
                  </p>

                  <Button
                    type="button"
                    variant="secondary"
                    size="sm"
                    className="mt-6"
                    onClick={() => setStatus("idle")}
                  >
                    Send another message
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate>
                  {/* Honeypot field for spam bots */}
                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="botcheck">Leave this field empty</label>
                    <input
                      id="botcheck"
                      name="botcheck"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={form.botcheck}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="name"
                        className="mb-2 block text-sm font-medium text-text-secondary"
                      >
                        Name
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        disabled={status === "submitting"}
                        value={form.name}
                        onChange={handleChange}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={
                          errors.name ? "name-error" : undefined
                        }
                        className="w-full rounded-xl border border-border-glass bg-white/[0.03] px-4 py-3 text-sm text-text-primary outline-none transition-colors placeholder:text-text-muted focus:border-primary/50 disabled:opacity-60"
                        placeholder="Your name"
                      />
                      {errors.name && (
                        <p
                          id="name-error"
                          className="mt-1.5 text-xs text-red-400"
                        >
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="email"
                        className="mb-2 block text-sm font-medium text-text-secondary"
                      >
                        Email
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        disabled={status === "submitting"}
                        value={form.email}
                        onChange={handleChange}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={
                          errors.email ? "email-error" : undefined
                        }
                        className="w-full rounded-xl border border-border-glass bg-white/[0.03] px-4 py-3 text-sm text-text-primary outline-none transition-colors placeholder:text-text-muted focus:border-primary/50 disabled:opacity-60"
                        placeholder="you@example.com"
                      />
                      {errors.email && (
                        <p
                          id="email-error"
                          className="mt-1.5 text-xs text-red-400"
                        >
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="mt-5">
                    <div className="mb-2 flex items-center justify-between">
                      <label
                        htmlFor="message"
                        className="block text-sm font-medium text-text-secondary"
                      >
                        Message
                      </label>
                      <span className="font-mono text-[11px] text-text-muted">
                        {form.message.trim().length}/2000
                      </span>
                    </div>

                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      maxLength={2000}
                      disabled={status === "submitting"}
                      value={form.message}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={
                        errors.message ? "message-error" : undefined
                      }
                      className="w-full resize-none rounded-xl border border-border-glass bg-white/[0.03] px-4 py-3 text-sm text-text-primary outline-none transition-colors placeholder:text-text-muted focus:border-primary/50 disabled:opacity-60"
                      placeholder="Tell me about your project or opportunity..."
                    />
                    {errors.message && (
                      <p
                        id="message-error"
                        className="mt-1.5 text-xs text-red-400"
                      >
                        {errors.message}
                      </p>
                    )}
                  </div>

                  {status === "error" && (
                    <div
                      role="alert"
                      className="mt-4 flex flex-col gap-3 rounded-xl border border-red-500/30 bg-red-500/10 p-3.5 text-sm text-red-300"
                    >
                      <div className="flex items-start gap-2.5">
                        <FiAlertCircle
                          className="mt-0.5 h-4 w-4 shrink-0 text-red-400"
                          aria-hidden="true"
                        />
                        <span>{errorMessage}</span>
                      </div>
                      <a
                        href={buildMailtoHref()}
                        className="inline-flex w-fit items-center gap-2 rounded-lg border border-red-400/30 bg-red-500/10 px-3 py-1.5 text-xs font-medium text-red-200 transition-colors hover:bg-red-500/20"
                      >
                        <FiMail className="h-3.5 w-3.5" aria-hidden="true" />
                        Open in Email Client
                      </a>
                    </div>
                  )}

                  <div className="mt-6 flex flex-wrap items-center gap-4">
                    <Button
                      type="submit"
                      variant="primary"
                      size="lg"
                      icon={FiSend}
                      iconPosition="right"
                      disabled={status === "submitting"}
                      className="w-full sm:w-auto"
                    >
                      {status === "submitting" ? "Sending..." : "Send Message"}
                    </Button>
                  </div>
                </form>
              )}
            </GlassCard>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}

export default Contact;
