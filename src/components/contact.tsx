"use client";
import { useState } from "react";
import {
  ArrowUpRight,
  Check,
  Copy,
  CodeXml,
  Link2,
  MapPin,
} from "lucide-react";
import { profile } from "@/lib/content";
import { Button } from "@/components/ui/button";
export function Contact() {
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setCopyError(false);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopyError(true);
    }
  }
  return (
    <section id="contact" className="contact-section">
      <div className="container">
        <div className="contact-top">
          <span className="section-label light">
            <span>07 /</span> LET’S CONNECT
          </span>
          <span className="contact-location">
            <MapPin size={14} />
            Missouri, United States
          </span>
        </div>
        <div className="contact-main">
          <h2>
            Good questions.
            <br />
            <em>Better possibilities.</em>
          </h2>
          <div className="contact-aside">
            <p>
              Have a research question, a complex dataset, or an opportunity to
              collaborate? Let’s start a conversation.
            </p>
            <a className="contact-cta" href={"mailto:" + profile.email}>
              Get in touch <ArrowUpRight size={24} />
            </a>
          </div>
        </div>
        <div className="contact-bottom">
          <div className="contact-emails">
            <div className="email-copy">
              <a href={"mailto:" + profile.email}>{profile.email}</a>
              <Button
                variant="ghost"
                size="icon"
                onClick={copyEmail}
                aria-label={copied ? "Email copied" : "Copy email address"}
                className="copy-button"
              >
                {copied ? <Check size={17} /> : <Copy size={17} />}
              </Button>
            </div>
            <a
              className="personal-email"
              href={"mailto:" + profile.personalEmail}
            >
              {profile.personalEmail}
            </a>
            <span className="copy-status" role="status">
              {copied
                ? "Email copied to clipboard."
                : copyError
                  ? "Please select the email address to copy it."
                  : ""}
            </span>
          </div>
          <div className="contact-socials">
            <a href={profile.linkedin} target="_blank" rel="noreferrer">
              <Link2 size={17} />
              LinkedIn
              <ArrowUpRight size={14} />
            </a>
            <a href={profile.github} target="_blank" rel="noreferrer">
              <CodeXml size={17} />
              GitHub
              <ArrowUpRight size={14} />
            </a>
            <a href="/bedanie-bulty-cv.docx" download>
              Download CV
              <ArrowUpRight size={14} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
