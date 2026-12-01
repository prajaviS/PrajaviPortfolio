"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Copy, Download, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";
import { profile } from "@/data/profile";
import Reveal from "@/components/ui/Reveal";
import MagneticButton from "@/components/ui/MagneticButton";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard can be blocked; fall back to opening the mail client.
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const links = [
    { href: profile.linkedin, label: "LinkedIn", Icon: LinkedinIcon, handle: "in/prajavis" },
    { href: profile.github, label: "GitHub", Icon: GithubIcon, handle: "prajavis" },
  ];

  return (
    <section id="contact" aria-labelledby="contact-title" className="relative overflow-hidden px-5 py-28 sm:px-8 sm:py-40 lg:px-12">
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[520px] w-[820px] max-w-full -translate-x-1/2 -translate-y-1/2 rounded-full blur-[140px]"
        style={{ background: "rgba(var(--accent-rgb),0.14)" }}
      />
      <div className="mx-auto max-w-4xl text-center">
        <Reveal>
          <p className="mb-6 flex items-center justify-center gap-3 font-mono text-xs uppercase tracking-[0.22em] text-muted">
            <span className="text-accent">06</span>
            <span className="h-px w-10 bg-white/15" />
            Contact
          </p>
        </Reveal>
        <Reveal delay={0.08}>
          <h2
            id="contact-title"
            className="text-balance text-5xl font-semibold leading-[1.02] tracking-tight sm:text-7xl"
          >
            Let&apos;s build something <span className="text-gradient">across the stack</span>.
          </h2>
        </Reveal>
        <Reveal delay={0.15}>
          <p className="mx-auto mt-6 max-w-xl text-lg text-muted">
            Have a product, a team or a problem that spans mobile, web and backend? I&apos;d like to hear about it.
          </p>
        </Reveal>

        <Reveal delay={0.22} className="mt-10 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
          <MagneticButton href={`mailto:${profile.email}`} ariaLabel={`Email ${profile.email}`}>
            <Mail size={16} /> {profile.email}
          </MagneticButton>
          <MagneticButton onClick={copy} variant="ghost" ariaLabel={copied ? "Email copied" : "Copy email address"}>
            {copied ? <Check size={16} /> : <Copy size={16} />}
            {copied ? "Copied" : "Copy email"}
          </MagneticButton>
        </Reveal>
        <p className="sr-only" role="status" aria-live="polite">
          {copied ? "Email address copied to clipboard" : ""}
        </p>

        <Reveal delay={0.3} className="mt-12 grid gap-3 sm:grid-cols-3">
          {links.map(({ href, label, Icon, handle }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="glass group flex items-center justify-between rounded-2xl p-5 text-left transition-colors hover:bg-white/[0.07]"
            >
              <span className="flex items-center gap-3">
                <Icon size={20} className="text-accent" aria-hidden />
                <span>
                  <span className="block font-medium">{label}</span>
                  <span className="block font-mono text-xs text-muted">{handle}</span>
                </span>
              </span>
              <ArrowUpRight size={18} className="text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
              <span className="sr-only">(opens in new tab)</span>
            </a>
          ))}
          <a
            href={profile.resume}
            download="Prajavi_Sharma_Resume.pdf"
            className="glass group flex items-center justify-between rounded-2xl p-5 text-left transition-colors hover:bg-white/[0.07]"
          >
            <span className="flex items-center gap-3">
              <Download size={20} className="text-accent" aria-hidden />
              <span>
                <span className="block font-medium">Resume</span>
                <span className="block font-mono text-xs text-muted">PDF</span>
              </span>
            </span>
          </a>
        </Reveal>
      </div>
    </section>
  );
}
