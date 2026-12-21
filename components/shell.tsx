"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowUpRight,
  Menu,
  X,
  Camera,
  Phone,
  ChevronRight,
} from "lucide-react";
import { instagram, nav, phone, services } from "@/lib/business";

export function Brand() {
  return (
    <Link href="/" className="brand" aria-label="S&S Transportation home">
      <span className="brand-symbol" aria-hidden="true">
        S<span>&</span>S
      </span>
      <span className="brand-label">
        STERLYN & SONS<small>TRANSPORT LTD.</small>
      </span>
    </Link>
  );
}
export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const reduced = useReducedMotion();
  useEffect(() => {
    const escape = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", escape);
    return () => window.removeEventListener("keydown", escape);
  }, []);
  const active = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);
  return (
    <header className="site-header">
      <div className="wrap nav-inner">
        <Brand />
        <nav aria-label="Main navigation" className="desktop-nav">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active(item.href) ? "page" : undefined}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <Link className="button small header-cta" href="/quote">
          Request a Quote <ArrowUpRight size={18} />
        </Link>
        <button
          type="button"
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-nav"
            aria-label="Mobile navigation"
            className="mobile-nav"
            initial={reduced ? false : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: reduced ? 0 : 0.25 }}
          >
            {nav.map((item) => (
              <Link
                href={item.href}
                key={item.href}
                onClick={() => setOpen(false)}
                aria-current={active(item.href) ? "page" : undefined}
              >
                {item.label}
                <ChevronRight />
              </Link>
            ))}
            <Link
              className="button"
              href="/quote"
              onClick={() => setOpen(false)}
            >
              Request a Quote <ArrowUpRight />
            </Link>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <Brand />
            <p>Transportation across Trinidad and deliveries to Tobago.</p>
            <a
              className="icon-link"
              href={instagram}
              target="_blank"
              rel="noreferrer"
              aria-label="S&S on Instagram"
            >
              <Camera size={22} />
            </a>
          </div>
          <div>
            <h3>Explore</h3>
            {[...nav, { label: "Request a Quote", href: "/quote" }].map((n) => (
              <Link key={n.href} href={n.href}>
                {n.label}
              </Link>
            ))}
          </div>
          <div>
            <h3>Services</h3>
            {services.map((s) => (
              <Link href={"/services/" + s.slug} key={s.slug}>
                {s.title}
              </Link>
            ))}
          </div>
          <div>
            <h3>Contact</h3>
            <a href="tel:+18683740138">
              <Phone size={15} /> {phone}
            </a>
            <span>Trinidad & Tobago</span>
            <Link href="/contact">
              Contact information <ArrowUpRight size={14} />
            </Link>
          </div>
        </div>
        <div className="footer-bottom">
          <div>
            <strong>Website Concept by Summit Marketing Group.</strong>
            <p>
              Independent demonstration. This is not the official S&S
              Transportation Services website. Demo requests are not
              transmitted.
            </p>
          </div>
          <span>© {new Date().getFullYear()} · Concept presentation</span>
        </div>
      </div>
    </footer>
  );
}
