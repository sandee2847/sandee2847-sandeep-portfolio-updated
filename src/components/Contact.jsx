import { useState } from "react";
import emailjs from "@emailjs/browser";
import { profile } from "../portfolio";
import Icon from "./Icon";

export default function Contact({ subject, onSubjectChange }) {
  const [status, setStatus] = useState("idle");
  async function send(event) {
    event.preventDefault();
    if (status === "sending") return;
    const form = event.currentTarget;
    const fields = Object.fromEntries(Array.from(new FormData(form), ([key, value]) => [key, value.trim()]));
    fields.subject ||= "Freelance project enquiry";
    for (const key of Object.keys(fields)) {
      if (!fields[key]) {
        const input = form.elements.namedItem(key);
        input.setCustomValidity("Please enter a value, not just spaces.");
        input.reportValidity();
        return;
      }
    }
    setStatus("sending");
    try {
      await emailjs.send("service_dnruco9", "template_9ba7x6c", fields, { publicKey: "XEilnPnMA8qacYi04" });
      form.reset();
      onSubjectChange("");
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }
  return (
    <section id="contactus" className="contact-section ruled">
      <div className="wrap section contact-layout">
        <div className="contact-intro">
          <p className="eyebrow"><span>05</span> / Freelance enquiries</p>
          <h2>Tell me about<br /><em>your project.</em></h2>
          <p className="description">What should your customers or team be able to do that they can't do today? A few lines are enough to start. I'll reply by email to discuss scope and next steps.</p>
          <a className="email-link" href={`mailto:${profile.email}`}>{profile.email} <Icon name="diagonal" /></a>
          <a className="phone-link" href="tel:+919466452847">+91 94664 52847</a>
          <p className="location"><Icon name="pin" size={15} /> Uttam Nagar, New Delhi</p>
        </div>
        <form className="contact-form" onSubmit={send} onInput={(e) => {
          e.target.setCustomValidity("");
          if (status === "sent" || status === "error") setStatus("idle");
        }} aria-label="Freelance project enquiry" aria-busy={status === "sending"}>
          <p className="form-heading"><span className="mono">Project brief</span><span className="mono">Direct to Sandeep</span></p>
          <fieldset disabled={status === "sending"}>
            <div className="form-pair">
              <label>Your name<input name="name" autoComplete="name" placeholder="Name" required /></label>
              <label>Email address<input name="email" type="email" autoComplete="email" placeholder="you@example.com" required /></label>
            </div>
            <label>Project topic (optional)<input name="subject" value={subject} onChange={(e) => onSubjectChange(e.target.value)} placeholder="e.g. A booking website for my travel agency" /></label>
            <label>What would you like to build?<textarea name="message" rows="4" placeholder="Tell me who it's for, what it should do, and any timeline you have in mind." required /></label>
            <button type="submit" className="button primary">{status === "sending" ? "Sending..." : "Send project enquiry"} <Icon name="diagonal" /></button>
          </fieldset>
          <p className="form-status" role="status">{status === "sent" && !subject && "Thanks for the brief. Your project enquiry has been sent."}{status === "error" && <>Your message couldn't be sent. Please try again or <a href={`mailto:${profile.email}`}>email me directly</a>.</>}</p>
        </form>
      </div>
    </section>
  );
}
