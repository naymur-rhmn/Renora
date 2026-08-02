import Link from "next/link";
import { Mail } from "lucide-react";
import {
  FaFacebook,
  FaLinkedin,
  FaInstagram,
  FaXTwitter,
} from "react-icons/fa6";
import Logo from "./Logo";

const footerLinks = {
  Company: [
    { label: "About", href: "/about" },
    { label: "Properties", href: "/properties" },
    { label: "Contact", href: "/contact" },
  ],
  Resources: [
    { label: "Help Center", href: "/help" },
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms & Conditions", href: "/terms" },
  ],
};

const socialLinks = [
  {
    href: "https://facebook.com",
    icon: FaFacebook,
  },
  {
    href: "https://linkedin.com",
    icon: FaLinkedin,
  },
  {
    href: "https://instagram.com",
    icon: FaInstagram,
  },
];

export default function Footer() {
  return (
    <footer className="border-t pt-8 bg-background">
      <div className="container-wrapper">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-4">
            <Link href="/">
              <Logo />
            </Link>

            <p className="max-w-xs text-sm leading-6 text-muted-foreground">
              Discover rental properties, connect with trusted landlords, and
              find your next home with confidence.
            </p>

            <div className="flex items-center gap-3">
              {socialLinks.map(({ href, icon: Icon }) => (
                <Link
                  key={href}
                  href={href}
                  target="_blank"
                  className="rounded-md border border-border p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                >
                  <Icon className="h-4 w-4" />
                </Link>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h3 className="mb-4 text-sm font-semibold text-foreground">
                {title}
              </h3>

              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground transition-colors hover:text-primary"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Contact */}
          <div>
            <h3 className="mb-4 text-sm font-semibold text-foreground">
              Contact
            </h3>

            <div className="space-y-3 text-sm text-muted-foreground">
              <p>
                Find your perfect rental home with an easy and secure
                experience.
              </p>

              <Link
                href="mailto:hello@renora.com"
                className="flex items-center gap-2 transition-colors hover:text-primary"
              >
                <Mail className="h-4 w-4" />
                hello@renora.com
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-6 text-sm text-muted-foreground md:flex-row">
          <p>© {new Date().getFullYear()} Renora. All rights reserved.</p>

          <p className="text-sm">Developed By Naymur Rahman</p>
        </div>
      </div>
    </footer>
  );
}
