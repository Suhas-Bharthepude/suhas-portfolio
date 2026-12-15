"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";

const FORMSPREE_ENDPOINT = "https://formspree.io/f/mnjeapvz";

const EMAIL = "bharthepude.s@northeastern.edu";
const GITHUB_URL = "https://github.com/Suhas-Bharthepude";
const LINKEDIN_URL = "https://www.linkedin.com/in/suhasbharthepude";

type FormStatus = "idle" | "submitting" | "success" | "error";
type FieldErrors = { name?: string; email?: string; message?: string };

// A terminal-style link: faint by default, amber on hover. External links open
// in a new tab with a trailing arrow; the mailto stays in place.
function ActionLink({
  href,
  label,
  external,
  children,
}: {
  href: string;
  label: string;
  external?: boolean;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      aria-label={label}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className="inline-flex items-center gap-1 self-start text-fg-dim underline-offset-4 transition-colors hover:text-amber hover:underline"
    >
      {children}
      {external && <span aria-hidden="true">↗</span>}
    </a>
  );
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(values: { name: string; email: string; message: string }) {
  const errors: FieldErrors = {};
  if (!values.name.trim()) errors.name = "Please enter your name.";
  if (!values.email.trim()) errors.email = "Please enter your email.";
  else if (!EMAIL_RE.test(values.email.trim()))
    errors.email = "Please enter a valid email address.";
  if (!values.message.trim()) errors.message = "Please enter a message.";
  return errors;
}

const fieldClass =
  "mt-2 w-full rounded-md border border-line bg-bg px-3 py-2 font-mono text-sm text-fg placeholder:text-fg-faint transition-colors focus:border-amber";

export function Contact() {
  const reduce = usePrefersReducedMotion();

  const [values, setValues] = useState({ name: "", email: "", message: "" });
  const [gotcha, setGotcha] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<FormStatus>("idle");

  const update =
    (field: "name" | "email" | "message") =>
    (
      e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
    ) =>
      setValues((v) => ({ ...v, [field]: e.target.value }));

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    // Honeypot filled by a bot: pretend it succeeded, never POST.
    if (gotcha) {
      setErrors({});
      setValues({ name: "", email: "", message: "" });
      setStatus("success");
      return;
    }

    const nextErrors = validate(values);
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }
    setErrors({});
    setStatus("submitting");

    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: values.name,
          email: values.email,
          message: values.message,
        }),
      });

      if (res.ok) {
        setStatus("success");
        setValues({ name: "", email: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  // Scroll reveal: fade + small upward slide, once. Under reduced motion,
  // render everything in its final state with no animation (animating to the
  // end values instantly, since the preference is only known after hydration).
  const reveal = (delay: number) =>
    reduce
      ? {
          initial: false as const,
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0 },
        }
      : {
          initial: { opacity: 0, y: 12 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, margin: "-80px" },
          transition: { duration: 0.5, ease: "easeOut" as const, delay },
        };

  const submitting = status === "submitting";

  return (
    <section
      id="contact"
      className="scroll-mt-24 px-6 py-12 md:px-12 md:py-16 lg:px-6 xl:px-42"
    >
      <div className="mx-auto max-w-content">
        <motion.header {...reveal(0)}>
          <h2 className="font-mono text-lg font-medium text-fg md:text-xl">
            <span aria-hidden="true" className="text-amber">{"> "}</span>contact
          </h2>
          <p className="mt-3 text-base text-fg-dim">
            Open to fall 2027 co-ops in AI and software engineering.
            Happy to talk.
          </p>
        </motion.header>

        <div className="mt-10 grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-x-12">
          {/* Left: working contact form */}
          <motion.div {...reveal(0.1)}>
            <form noValidate onSubmit={onSubmit}>
              {/* Honeypot: hidden from users and assistive tech */}
              <div className="sr-only" aria-hidden="true">
                <label htmlFor="contact-gotcha">Leave this field empty</label>
                <input
                  id="contact-gotcha"
                  type="text"
                  name="_gotcha"
                  tabIndex={-1}
                  autoComplete="off"
                  value={gotcha}
                  onChange={(e) => setGotcha(e.target.value)}
                />
              </div>

              <div className="space-y-5">
                {/* Name */}
                <div>
                  <label
                    htmlFor="contact-name"
                    className="font-mono text-xs text-fg-faint"
                  >
                    <span aria-hidden="true">{"> "}</span>name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    placeholder="Ada Lovelace"
                    value={values.name}
                    onChange={update("name")}
                    aria-invalid={errors.name ? true : undefined}
                    aria-describedby={
                      errors.name ? "contact-name-error" : undefined
                    }
                    className={fieldClass}
                  />
                  {errors.name && (
                    <p
                      id="contact-name-error"
                      className="mt-1 font-mono text-xs text-fg"
                    >
                      {errors.name}
                    </p>
                  )}
                </div>

                {/* Email */}
                <div>
                  <label
                    htmlFor="contact-email"
                    className="font-mono text-xs text-fg-faint"
                  >
                    <span aria-hidden="true">{"> "}</span>email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="you@example.com"
                    value={values.email}
                    onChange={update("email")}
                    aria-invalid={errors.email ? true : undefined}
                    aria-describedby={
                      errors.email ? "contact-email-error" : undefined
                    }
                    className={fieldClass}
                  />
                  {errors.email && (
                    <p
                      id="contact-email-error"
                      className="mt-1 font-mono text-xs text-fg"
                    >
                      {errors.email}
                    </p>
                  )}
                </div>

                {/* Message */}
                <div>
                  <label
                    htmlFor="contact-message"
                    className="font-mono text-xs text-fg-faint"
                  >
                    <span aria-hidden="true">{"> "}</span>message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    required
                    rows={5}
                    placeholder="What's on your mind?"
                    value={values.message}
                    onChange={update("message")}
                    aria-invalid={errors.message ? true : undefined}
                    aria-describedby={
                      errors.message ? "contact-message-error" : undefined
                    }
                    className={`${fieldClass} resize-y`}
                  />
                  {errors.message && (
                    <p
                      id="contact-message-error"
                      className="mt-1 font-mono text-xs text-fg"
                    >
                      {errors.message}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  aria-label="Send message"
                  className="inline-flex items-center justify-center rounded-md bg-amber px-4 py-2 font-mono text-sm font-medium text-bg transition-colors hover:bg-amber-dim disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {submitting ? "sending..." : "> send"}
                </button>

                {/* Submission status, announced politely */}
                <p aria-live="polite" className="min-h-[1.5rem] font-mono text-sm">
                  {status === "success" && (
                    <span className="text-amber">
                      {"> message sent. I will get back to you."}
                    </span>
                  )}
                  {status === "error" && (
                    <span className="text-fg">
                      Something went wrong. Please email me directly at {EMAIL}.
                    </span>
                  )}
                </p>
              </div>
            </form>
          </motion.div>

          {/* Right: direct contact */}
          <motion.div {...reveal(0.18)}>
            <p className="font-mono text-xs text-fg-faint">
              <span aria-hidden="true">{"> "}</span>direct
            </p>
            <div className="mt-4 flex flex-col items-start gap-3 font-mono text-sm">
              <ActionLink href={`mailto:${EMAIL}`} label={`Email ${EMAIL}`}>
                {EMAIL}
              </ActionLink>
              <ActionLink
                href={GITHUB_URL}
                label="GitHub profile (opens in a new tab)"
                external
              >
                GitHub
              </ActionLink>
              <ActionLink
                href={LINKEDIN_URL}
                label="LinkedIn profile (opens in a new tab)"
                external
              >
                LinkedIn
              </ActionLink>
            </div>
          </motion.div>
        </div>

        {/* Footer */}
        <motion.div
          {...reveal(0.24)}
          className="mt-16 border-t border-line pt-6"
        >
          <p className="font-mono text-xs text-fg-faint">
            © 2026 Suhas Bharthepude
          </p>
        </motion.div>
      </div>
    </section>
  );
}
