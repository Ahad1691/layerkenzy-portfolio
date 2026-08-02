"use client";

import { useState, type FormEvent } from "react";
import { siteConfig } from "@/data/content";
import { FadeIn } from "@/components/Motion";

type FormState = {
  name: string;
  email: string;
  message: string;
};

type Errors = Partial<Record<keyof FormState, string>>;

function validate(values: FormState): Errors {
  const errors: Errors = {};
  if (!values.name.trim()) errors.name = "Name is required.";
  if (!values.email.trim()) {
    errors.email = "Email is required.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    errors.email = "Enter a valid email.";
  }
  if (!values.message.trim() || values.message.trim().length < 10) {
    errors.message = "Message should be at least 10 characters.";
  }
  return errors;
}

export function Contact() {
  const [values, setValues] = useState<FormState>({
    name: "",
    email: "",
    message: "",
  });
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const subject = encodeURIComponent(
      `Work inquiry from ${values.name.trim()}`,
    );
    const body = encodeURIComponent(
      `Name: ${values.name.trim()}\nEmail: ${values.email.trim()}\n\n${values.message.trim()}`,
    );
    window.location.href = `mailto:${siteConfig.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  }

  const fieldClass =
    "h-12 w-full border border-border bg-transparent px-4 font-mono text-sm text-foreground outline-none transition-colors placeholder:text-muted/40 focus:border-coral";

  return (
    <section
      id="contact"
      className="border-t border-border px-6 py-20 sm:pl-16 md:px-8 md:py-28 lg:pl-20"
      aria-labelledby="contact-heading"
    >
      <div className="mx-auto grid max-w-[1400px] gap-14 lg:grid-cols-2 lg:gap-24">
        <FadeIn>
          <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.28em] text-violet">
            Contact
          </p>
          <h2
            id="contact-heading"
            className="font-serif text-4xl leading-tight text-foreground md:text-5xl lg:text-6xl"
          >
            Let&apos;s build{" "}
            <em className="italic text-coral">something.</em>
          </h2>
          <p className="mt-6 max-w-md text-base leading-relaxed text-muted">
            Brands, founders, and ecosystem teams — creator marketing, GTM, or
            social that converts attention into adoption.
          </p>

          <ul className="mt-10 space-y-3 font-mono text-xs uppercase tracking-[0.16em] text-muted">
            <li>
              <a
                href={`mailto:${siteConfig.email}`}
                className="transition-colors hover:text-coral"
              >
                {siteConfig.email}
              </a>
            </li>
            <li>
              <a
                href={siteConfig.xUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-teal"
              >
                X / @{siteConfig.name}
              </a>
            </li>
            <li>
              <a
                href={siteConfig.telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-amber"
              >
                Telegram / {siteConfig.telegramHandle}
              </a>
            </li>
          </ul>
        </FadeIn>

        <FadeIn delay={0.1}>
          <form
            onSubmit={onSubmit}
            className="space-y-5"
            noValidate
            aria-label="Contact form"
          >
            <div>
              <label
                htmlFor="name"
                className="mb-2 block font-mono text-[10px] uppercase tracking-[0.18em] text-muted"
              >
                Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                autoComplete="name"
                value={values.name}
                onChange={(e) =>
                  setValues((v) => ({ ...v, name: e.target.value }))
                }
                className={fieldClass}
                placeholder="Your name"
                aria-invalid={Boolean(errors.name)}
              />
              {errors.name ? (
                <p className="mt-2 text-xs text-coral" role="alert">
                  {errors.name}
                </p>
              ) : null}
            </div>

            <div>
              <label
                htmlFor="email"
                className="mb-2 block font-mono text-[10px] uppercase tracking-[0.18em] text-muted"
              >
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                value={values.email}
                onChange={(e) =>
                  setValues((v) => ({ ...v, email: e.target.value }))
                }
                className={fieldClass}
                placeholder="you@brand.com"
                aria-invalid={Boolean(errors.email)}
              />
              {errors.email ? (
                <p className="mt-2 text-xs text-coral" role="alert">
                  {errors.email}
                </p>
              ) : null}
            </div>

            <div>
              <label
                htmlFor="message"
                className="mb-2 block font-mono text-[10px] uppercase tracking-[0.18em] text-muted"
              >
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                value={values.message}
                onChange={(e) =>
                  setValues((v) => ({ ...v, message: e.target.value }))
                }
                className="w-full resize-y border border-border bg-transparent px-4 py-3 font-mono text-sm text-foreground outline-none transition-colors placeholder:text-muted/40 focus:border-coral"
                placeholder="Brand, timeline, what success looks like."
                aria-invalid={Boolean(errors.message)}
              />
              {errors.message ? (
                <p className="mt-2 text-xs text-coral" role="alert">
                  {errors.message}
                </p>
              ) : null}
            </div>

            <button
              type="submit"
              className="inline-flex h-12 items-center justify-center bg-coral px-8 font-mono text-xs uppercase tracking-[0.18em] text-white transition-opacity hover:opacity-90"
            >
              Send message
            </button>

            {submitted ? (
              <p className="font-mono text-xs text-muted" role="status">
                Opening your email client… Or write{" "}
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="text-coral underline underline-offset-4"
                >
                  {siteConfig.email}
                </a>
              </p>
            ) : null}
          </form>
        </FadeIn>
      </div>
    </section>
  );
}
