import { useRef, useState, type FormEvent } from "react";
import emailjs from "@emailjs/browser";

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
      await emailjs.sendForm(
        "codenimata",
        "template_lv6gk0n",
        form,
        "tJmy4H9Fuf1ebrq7Z",
      );
      setStatus("Your audit request is in! I'll review your website and get back to you.");
      form.reset();
    } catch (error) {
      console.error("EmailJS failed to send the audit request:", error);
      setStatus("Something went wrong. Please try again.");
    } finally {
      sendingRef.current = false;
      setLoading(false);
    }
  };

  return { formRef, loading, status, sendEmail };
}
