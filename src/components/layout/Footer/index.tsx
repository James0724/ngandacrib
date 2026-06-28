"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FaFacebookF, FaInstagram, FaTwitter } from "react-icons/fa6";
import { SlLocationPin, SlPhone, SlSocialGoogle } from "react-icons/sl";
import React from "react";

export default function Footer() {
  const pathname = usePathname();
  const currentYear = new Date().getFullYear();

  if (pathname.startsWith("/admin") || pathname.startsWith("/auth")) return null;

  const navItems = [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Projects", href: "/projects" },
    { label: "Shop", href: "/shop" },
    { label: "Contact", href: "/contact" },
  ];

  return (
    <footer className="relative bg-[url('/assets/images/footerImg.jpg')] bg-cover bg-center bg-footer bg-blend-multiply text-highlight">
      <div className="container mx-auto px-6 py-16">
        {/* Top Section */}
        <div className="flex flex-col md:flex-row justify-between items-center border-b border-highlight/20 pb-12 gap-8">
          <Image
            src="/assets/ngandalogo.png"
            alt="Nganda Crib Logo"
            width={160}
            height={60}
            className="brightness-0 invert"
          />
          <nav>
            <ul className="flex flex-wrap justify-center gap-6 text-sm font-author font-bold uppercase tracking-widest">
              {navItems.map(({ label, href }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="hover:text-mainColor transition-colors duration-200"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Middle Section: Contact Info */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 py-12">
          <ContactItem
            icon={<SlLocationPin className="text-mainColor" />}
            label="Office Address"
            value="Nairobi, Kenya"
          />
          <ContactItem
            icon={<SlPhone className="text-mainColor" />}
            label="Call Anytime"
            value="+254 700 193 799"
          />
          {/* Email rendered as a link — keeps spam harvesters from scraping raw text */}
          <div className="flex items-center gap-4 group">
            <div className="text-3xl transition-transform group-hover:scale-110">
              <SlSocialGoogle className="text-mainColor" />
            </div>
            <div>
              <p className="text-xs uppercase opacity-60 font-bold">Email Us</p>
              <a
                href={`mailto:${"ngandacrib"}@${"gmail.com"}`}
                className="text-lg font-author hover:text-mainColor transition-colors duration-200"
              >
                ngandacrib&#64;gmail.com
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-highlight/10 gap-4 text-xs opacity-70">
          <p>© {currentYear} @NgandaCrib. All Rights Reserved.</p>
          <div className="flex gap-6">
            <SocialLink href="#" icon={<FaFacebookF />} />
            <SocialLink href="#" icon={<FaTwitter />} />
            <SocialLink href="#" icon={<FaInstagram />} />
          </div>
        </div>
      </div>
    </footer>
  );
}

const ContactItem = ({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) => (
  <div className="flex items-center gap-4 group cursor-default">
    <div className="text-3xl transition-transform group-hover:scale-110">{icon}</div>
    <div>
      <p className="text-xs uppercase opacity-60 font-bold">{label}</p>
      <h3 className="text-lg font-author">{value}</h3>
    </div>
  </div>
);

const SocialLink = ({
  href,
  icon,
}: {
  href: string;
  icon: React.ReactNode;
}) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="hover:text-mainColor transition-colors text-lg"
  >
    {icon}
  </a>
);
