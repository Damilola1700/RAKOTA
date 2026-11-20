

import { ArrowUp } from "lucide-react";
import {Link} from "react-router-dom";

const headingClass = "font-heading text-base font-semibold text-white";

const linkClass =
  "font-heading text-sm font-medium text-[#A4CDBA] transition-colors hover:text-white focus-visible:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#07865A] bg-[#1C2420] font-sans text-[#A4CDBA]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10  lg:grid-cols-[1.6fr_1fr_1fr_1fr_1fr]">
          <div className="col-span-2 lg:col-span-1">
            <Link to="/" className="flex items-center gap-3">
              <img
                src="https://res.cloudinary.com/rur5cqsg/image/upload/logo_2_1.png"
                alt="RAKOTA"
                className="size- h-8 rounded-xl"
              />
            </Link>
            <p className="mt-5 max-w-xs text-sm leading-relaxed font-heading">
              A digital business notebook that simplifies sales tracking,
              expense management, transaction records, and business performance
              monitoring in one place.
            </p>
          </div>

          <div>
            <h3 className={headingClass}>Product</h3>
            <ul className="mt-4 space-y-2">
              <li>
                <Link to="" className={linkClass}>
                  Overview
                </Link>
              </li>
              <li>
                <Link to="" className={linkClass}>
                  Features
                </Link>
              </li>
              <li>
                <a href="#how-it-works" className={linkClass}>
                  How It Works
                </a>
              </li>
              <li>
                <Link to="" className={linkClass}>
                  Business Overview
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className={headingClass}>Company</h3>
            <ul className="mt-4 space-y-2">
              <li>
                <Link to="" className={linkClass}>
                  About
                </Link>
              </li>
              <li>
                <Link to="" className={linkClass}>
                  Contact
                </Link>
              </li>
              <li>
                <Link to="" className={linkClass}>
                  Feedback
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className={headingClass}>Resources</h3>
            <ul className="mt-4 space-y-2">
              <li>
                <Link to="" className={linkClass}>
                  Help & Support
                </Link>
              </li>
              <li>
                <a href="#faq"  className={linkClass}>
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className={headingClass}>Legal</h3>
            <ul className="mt-4 space-y-2">
              <li>
                <Link to="" className={linkClass}>
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="" className={linkClass}>
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>
        </div>

        
        <div className="font-heading mt-12 flex flex-col gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-[#929B95]">
            © {year} RAKOTA. All rights reserved.
          </p>

          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="font-sans inline-flex min-h-11 items-center gap-2 self-start rounded-xl border border-[#A4CDBA]/40 px-4 text-sm font-medium text-[#A4CDBA] transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:self-auto"
          >
            <ArrowUp size={16} aria-hidden="true" />
            Back to top
          </button>
        </div>
      </div>
    </footer>
  );
}
