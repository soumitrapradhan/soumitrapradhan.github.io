import {
  Facebook,
  Github,
  Instagram,
  Linkedin,
  Mail,
  Terminal,
  BadgeCheck,
  Twitter,
} from "lucide-react";
import { site } from "../data/site.js";

// Add or remove accounts here. Each line is one icon.
const INSTAGRAM = "https://www.instagram.com/shadow_soumitra?evlk=bmcxNGJqcmhkdXFi";
const FACEBOOK = "https://www.facebook.com/share/186ys8BygK/";
const TWITTER = "https://x.com/soumitra989";

export default function Social({ className = "" }) {
  const items = [
    { href: site.linkedin, label: "LinkedIn", Icon: Linkedin },
    { href: site.github, label: "GitHub", Icon: Github },
    { href: site.tryhackme, label: "TryHackMe", Icon: Terminal },
    { href: site.credly, label: "Credly", Icon: BadgeCheck },
    { href: INSTAGRAM, label: "Instagram", Icon: Instagram },
    { href: FACEBOOK, label: "Facebook", Icon: Facebook },
    { href: TWITTER, label: "X (Twitter)", Icon: Twitter },
    { href: `mailto:${site.email}`, label: "Email", Icon: Mail },
  ].filter((i) => i.href);

  return (
    <div className={`flex flex-wrap items-center justify-center gap-3 ${className}`}>
      {items.map(({ href, label, Icon }) => (
        <a
          key={label}
          href={href}
          target={label === "Email" ? undefined : "_blank"}
          rel="noopener noreferrer"
          aria-label={label}
          title={label}
          className="grid h-11 w-11 place-items-center rounded-xl border border-white/10 bg-white/5 text-muted transition hover:-translate-y-0.5 hover:border-primary/60 hover:text-white"
        >
          <Icon size={18} />
        </a>
      ))}
    </div>
  );
}
