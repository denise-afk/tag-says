import Link from "next/link";
import { NewsletterForm } from "@/components/NewsletterForm";
import { SITE } from "@/lib/constants";

const FOOTER_LINKS = [
  { href: "/create", label: "Create Your Tag" },
  { href: "/about", label: "About" },
  { href: "/faq", label: "FAQ" },
  { href: "/faq#shipping", label: "Shipping" },
  { href: "/faq#returns", label: "Returns" },
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
  { href: "/about#contact", label: "Contact" },
];

export function Footer() {
  return (
    <footer className="border-t border-hairline mt-24">
      <div className="mx-auto max-w-content px-5 sm:px-8 py-14 grid gap-12 md:grid-cols-3">
        <div>
          <p className="font-display font-black text-xl">{SITE.name}</p>
          <p className="mt-3 text-sm text-muted max-w-[26ch]">
            Your tag says where you live.
            <br />
            You say who you are.
          </p>
          <div className="mt-6 flex gap-4 text-sm text-muted">
            <span aria-disabled="true">Instagram</span>
            <span aria-disabled="true">TikTok</span>
          </div>
        </div>

        <nav aria-label="Footer" className="grid grid-cols-2 gap-x-6 gap-y-2 text-sm">
          {FOOTER_LINKS.map((link) => (
            <Link key={link.label} href={link.href} className="hover:text-muted">
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="text-sm">
          <p className="block font-display font-semibold uppercase tracking-wide text-xs mb-2">
            What does your tag say?
          </p>
          <NewsletterForm id="newsletter-email" />
        </div>
      </div>

      <div className="border-t border-hairline">
        <p className="mx-auto max-w-content px-5 sm:px-8 py-5 text-xs text-muted">
          &copy; {new Date().getFullYear()} {SITE.name} All rights reserved.
        </p>
      </div>
    </footer>
  );
}
