import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { EASE } from "./ui.jsx";

const ENDPOINT = `https://formspree.io/f/${import.meta.env.VITE_FORMSPREE_ID ?? "yourFormspreeFormId"}`;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const EMPTY = { name: "", email: "", role: "", message: "", company: "" };

export default function ContactForm() {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");

  const update = (field) => (event) => {
    setValues((v) => ({ ...v, [field]: event.target.value }));
    setErrors((e) => ({ ...e, [field]: undefined }));
  };

  const validate = () => {
    const next = {};
    if (values.name.trim().length < 2) next.name = "Tell me your name.";
    if (!EMAIL_RE.test(values.email))
      next.email = "A valid email so I can reply.";
    if (values.message.trim().length < 12)
      next.message = "A sentence or two about the role or opportunity.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const onSubmit = async (event) => {
    event.preventDefault();
    if (!validate()) {
      document.querySelector('[aria-invalid="true"]')?.focus();
      return;
    }

    setStatus("sending");
    try {
      const response = await fetch(ENDPOINT, {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: values.name,
          email: values.email,
          role: values.role,
          message: values.message,
          _subject: `New message from ${values.name}`,
          _gotcha: values.company,
        }),
      });

      if (!response.ok) throw new Error("Request failed");
      setStatus("sent");
      setValues(EMPTY);
    } catch {
      setStatus("error");
    }
  };

  if (status === "sent") {
    return (
      <motion.div
        className="form form--sent"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: EASE }}
        role="status"
      >
        <span className="form__tick" aria-hidden="true">
          ✦
        </span>
        <h3>Message sent</h3>
        <p>Thanks I read every one. You’ll hear back within 48 hours.</p>
        <button
          type="button"
          className="text-link"
          onClick={() => setStatus("idle")}
        >
          Send another
        </button>
      </motion.div>
    );
  }

  return (
    <form className="form" onSubmit={onSubmit} noValidate>
      <div className="field">
        <label htmlFor="cf-name">Name</label>
        <input
          id="cf-name"
          name="name"
          type="text"
          autoComplete="name"
          value={values.name}
          onChange={update("name")}
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? "err-name" : undefined}
        />
        {errors.name && (
          <p className="field__error" id="err-name">
            {errors.name}
          </p>
        )}
      </div>

      <div className="field">
        <label htmlFor="cf-email">Email</label>
        <input
          id="cf-email"
          name="email"
          type="email"
          autoComplete="email"
          value={values.email}
          onChange={update("email")}
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? "err-email" : undefined}
        />
        {errors.email && (
          <p className="field__error" id="err-email">
            {errors.email}
          </p>
        )}
      </div>

      <div className="field">
        <label htmlFor="cf-role">Role type (optional)</label>
        <select
          id="cf-role"
          name="role"
          value={values.role}
          onChange={update("role")}
        >
          <option value="">Select an option</option>
          <option value="Graduate programme">Graduate programme</option>
          <option value="Internship">Internship</option>
          <option value="Full-time">Full-time</option>
          <option value="Contract">Contract</option>
          <option value="Other">Other</option>
        </select>
      </div>

      <div className="field">
        <label htmlFor="cf-message">Message</label>
        <textarea
          id="cf-message"
          name="message"
          rows="4"
          value={values.message}
          onChange={update("message")}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "err-message" : undefined}
        />
        {errors.message && (
          <p className="field__error" id="err-message">
            {errors.message}
          </p>
        )}
      </div>

      <input
        className="hp"
        type="text"
        name="company"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        value={values.company}
        onChange={update("company")}
      />

      <div className="form__foot">
        <button
          type="submit"
          className="pill pill--solid"
          disabled={status === "sending"}
        >
          <span>{status === "sending" ? "Sending…" : "Send message"}</span>
          <svg viewBox="0 0 24 24" aria-hidden="true" className="pill__arrow">
            <path d="M4 12h15M13 6l6 6-6 6" />
          </svg>
        </button>
        <AnimatePresence>
          {status === "error" && (
            <motion.p
              className="form__error"
              role="alert"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              Something broke please email me directly instead.
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </form>
  );
}
