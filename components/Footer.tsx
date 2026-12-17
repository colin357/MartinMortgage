"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";

const loanPrograms = [
  { name: "Home Purchase",           href: "/purchase" },
  { name: "Refinance",               href: "/refinance" },
  { name: "Down Payment Assistance Program", href: "/down-payment-assistance" },
  { name: "Investor Loans",          href: "/investors" },
  { name: "New Construction",        href: "/new-construction" },
];

const company = [
  { name: "About Us",       href: "/#about" },
  { name: "Local Favorites", href: "/local-favorites" },
  { name: "Reviews",        href: "/#testimonials" },
  { name: "Contact",        href: "/#contact" },
];

function FooterLogo() {
  const [imgError, setImgError] = useState(false);

  if (!imgError) {
    return (
      <Image
        src="/images/logo.png"
        alt="Martin Mortgage Group"
        width={200}
        height={54}
        className="h-12 w-auto object-contain brightness-0 invert"
        onError={() => setImgError(true)}
      />
    );
  }

  return (
    <div className="flex items-center gap-3">
      <div className="w-10 h-10 bg-accent-400 rounded-full flex items-center justify-center flex-shrink-0">
        <span className="text-white font-black text-base">M</span>
      </div>
      <div>
        <div className="font-black text-lg leading-tight uppercase tracking-tight">
          Martin Mortgage
        </div>
        <div className="text-xs text-accent-400 font-bold tracking-widest uppercase">
          Group
        </div>
      </div>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="bg-navy-800 text-white">
      <div className="container-max section-padding pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">

          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="mb-5">
              <FooterLogo />
            </div>
            <p className="text-navy-200 text-sm leading-relaxed mb-4">
              Your trusted mortgage partner in Raleigh, NC. Personalized
              service, expert guidance, and a team that goes the extra mile
              for every client.
            </p>
            <a href="tel:9196129978" className="text-accent-300 hover:text-white transition-colors text-sm font-semibold">
              (919) 612-9978
            </a>
          </div>

          {/* Loan Programs */}
          <div>
            <h3 className="text-accent-400 font-bold text-xs uppercase tracking-widest mb-4">
              Loan Programs
            </h3>
            <ul className="space-y-3">
              {loanPrograms.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href as any}
                    className="text-navy-200 hover:text-white transition-colors text-sm"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-accent-400 font-bold text-xs uppercase tracking-widest mb-4">
              Company
            </h3>
            <ul className="space-y-3">
              {company.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href as any}
                    className="text-navy-200 hover:text-white transition-colors text-sm"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Areas Served */}
          <div>
            <h3 className="text-accent-400 font-bold text-xs uppercase tracking-widest mb-4">
              Areas We Serve
            </h3>
            <ul className="space-y-3 text-sm text-navy-200">
              <li>Raleigh, NC</li>
              <li>Durham, NC</li>
              <li>Cary, NC</li>
              <li>Chapel Hill, NC</li>
              <li>Wake Forest, NC</li>
              <li>All of North Carolina</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-navy-700 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-navy-300 text-xs">
              &copy; {new Date().getFullYear()} Martin Mortgage Group. All rights reserved.
              NMLS# 131445 | Fairway Independent Mortgage Corporation NMLS# 2289. Equal Housing Lender.
              {" "}Designed by{" "}
              <a href="https://ownitsocial.com" target="_blank" rel="noopener" className="hover:text-white transition-colors">
                Own It Social
              </a>
            </p>
            <p className="text-navy-400 text-xs">Raleigh, North Carolina</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
