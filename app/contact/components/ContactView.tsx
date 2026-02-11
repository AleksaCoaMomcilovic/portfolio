"use client";

import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import type { ContactPageContent } from "../../../types/pageContent.types";
import styles from "./styles.module.scss";

type ContactViewProps = {
  content: ContactPageContent;
};

const ContactView = ({ content }: ContactViewProps) => {
  const headingButton = content.headingButtonContactpage;
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">(
    "idle",
  );
  const [errorMessage, setErrorMessage] = useState("");
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    const handleTransition = () => setIsExiting(true);
    window.addEventListener("page-transition-start", handleTransition);
    return () => {
      window.removeEventListener("page-transition-start", handleTransition);
    };
  }, []);

  const onChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("loading");
    setErrorMessage("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!res.ok) {
        const data = (await res.json().catch(() => null)) as
          | { error?: string }
          | null;
        setStatus("error");
        setErrorMessage(data?.error ?? "Something went wrong. Try again.");
        return;
      }

      setForm({ firstName: "", lastName: "", email: "", message: "" });
      setStatus("success");
    } catch {
      setStatus("error");
      setErrorMessage("Network error. Try again.");
    }
  };

  return (
    <section
      className={`${styles.contact} ${isExiting ? styles.isExiting : ""}`}
    >
      <div className={styles.frame}>
        <form className={styles.form} onSubmit={onSubmit}>
          {headingButton && (
            <p className={styles.headerText}>{headingButton.heading}</p>
          )}

          <div className={styles.row}>
            <input
              className={styles.input}
              type="text"
              placeholder="First name"
              aria-label="First name"
              name="firstName"
              value={form.firstName}
              onChange={onChange}
              required
            />
            <input
              className={styles.input}
              type="text"
              placeholder="Last name"
              aria-label="Last name"
              name="lastName"
              value={form.lastName}
              onChange={onChange}
              required
            />
          </div>

          <input
            className={styles.input}
            type="email"
            placeholder="Email"
            aria-label="Email"
            name="email"
            value={form.email}
            onChange={onChange}
            required
          />

          <input
            className={`${styles.input} ${styles.message}`}
            type="text"
            placeholder="Message"
            aria-label="Message"
            name="message"
            value={form.message}
            onChange={onChange}
            required
          />

          <div className={styles.actions}>
            <button className={styles.submitButton} type="submit">
              {status === "loading" ? "Sending..." : headingButton?.button}
            </button>
          </div>

          {status === "success" && (
            <p className={styles.successMessage}>
              Thanks! I&apos;ll get back to you.
            </p>
          )}
          {status === "error" && (
            <p className={styles.errorMessage}>{errorMessage}</p>
          )}
        </form>
      </div>
    </section>
  );
};

export default ContactView;
