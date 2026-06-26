"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";

type FormState = "idle" | "loading" | "success" | "error";

export function ContactForm() {
  const [state, setState] = useState<FormState>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setState("loading");
    setErrorMessage("");

    const formData = new FormData(event.currentTarget);
    const payload = {
      name: formData.get("name") as string,
      email: formData.get("email") as string,
      subject: formData.get("subject") as string,
      message: formData.get("message") as string,
    };

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const data = (await response.json()) as { error?: string };
        throw new Error(data.error ?? "Failed to send message");
      }

      setState("success");
      event.currentTarget.reset();
    } catch (error) {
      setState("error");
      setErrorMessage(
        error instanceof Error ? error.message : "Something went wrong",
      );
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <Input label="Name" name="name" required placeholder="Your name" />
        <Input
          label="Email"
          name="email"
          type="email"
          required
          placeholder="you@email.com"
        />
      </div>
      <Input
        label="Subject"
        name="subject"
        required
        placeholder="Project inquiry"
      />
      <Textarea
        label="Message"
        name="message"
        required
        placeholder="Tell me about your project..."
      />

      {state === "success" && (
        <p className="font-mono text-sm text-cyan">
          Message sent. I&apos;ll get back to you soon.
        </p>
      )}
      {state === "error" && (
        <p className="font-mono text-sm text-red-400">{errorMessage}</p>
      )}

      <Button type="submit" disabled={state === "loading"} magnetic>
        {state === "loading" ? "Sending..." : "Send Message"}
      </Button>
    </form>
  );
}
