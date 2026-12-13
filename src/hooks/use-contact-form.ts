import { useRef, useState, type FormEvent } from "react";

export function useContactForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const sendingRef = useRef(false);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");

  const sendEmail = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = formRef.current;
    if (!form || sendingRef.current) return;

    sendingRef.current = true;
    setLoading(true);
    setStatus("");

    try {
      const fields = new FormData(form);
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(fields.entries())),
      });
      if (!response.ok) {
        const result = await response.json().catch(() => null);
        throw new Error(result?.error || "Something went wrong. Please try again.");
      }
      setStatus("Your audit request is in! I'll review your website and get back to you.");
      form.reset();
    } catch {
      setStatus("Something went wrong. Please try again.");
    } finally {
      sendingRef.current = false;
      setLoading(false);
    }
  };

  return { formRef, loading, status, sendEmail };
}
