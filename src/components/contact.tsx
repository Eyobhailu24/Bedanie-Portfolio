"use client";
import { usePortfolio, Copy } from "@/components/portfolio-provider";
import { useState } from "react";
import { Check, Copy as CopyIcon, CodeXml, Link2, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
export function Contact() {
  const { content, t } = usePortfolio();
  const profile = content.profile;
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
            <span>
              <Copy text={"07 /"} />
            </span>{" "}
            <Copy text={"LET’S CONNECT"} />
          </span>
          <span className="contact-location">
            <MapPin size={14} />
            {profile.location}
          </span>
        </div>
        <div className="contact-main">
          <h2>
            <Copy text={"Good questions."} />
            <br />
            <em>
              <Copy text={"Better possibilities."} />
            </em>
          </h2>
          <div className="contact-aside">
            <p>
              <Copy
                text={
                  "Have a research question, a complex dataset, or an opportunity to collaborate? Let’s start a conversation."
                }
              />
            </p>
            <a className="contact-cta" href={"mailto:" + profile.email}>
              <Copy text={"Get in touch"} />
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
                aria-label={
                  copied ? t("Email copied") : t("Copy email address")
                }
                className="copy-button"
              >
                {copied ? <Check size={17} /> : <CopyIcon size={17} />}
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
                ? t("Email copied to clipboard.")
                : copyError
                  ? t("Please select the email address to copy it.")
                  : ""}
            </span>
          </div>
          <div className="contact-socials">
            <a href={profile.linkedin} target="_blank" rel="noreferrer">
              <Link2 size={17} />
              <Copy text={"LinkedIn"} />
            </a>
            <a href={profile.github} target="_blank" rel="noreferrer">
              <CodeXml size={17} />
              <Copy text={"GitHub"} />
            </a>
            <a href={profile.cvUrl} download>
              <Copy text={"Download CV"} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
