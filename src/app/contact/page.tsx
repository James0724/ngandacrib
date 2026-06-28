"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { Phone, CheckCircle } from "lucide-react";
import BookingModal from "@/components/shop/BookingModal";
import { Input, Textarea } from "@/components/ui/FormField";
import { Btn } from "@/components/ui/Btn";
import {
  SlSocialFacebook,
  SlSocialGoogle,
  SlSocialInstagram,
  SlSocialYoutube,
} from "react-icons/sl";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import PageHeroSecrion from "@/components/PageHeroSection";
import SectionHeading from "@/components/ui/section-heading";
import { FaWhatsapp } from "react-icons/fa6";

// ... (Reveal and FeatureItem components remain exactly as they were)
const Reveal = ({
  children,
  delay = 0,
  direction = "up",
  className = "",
}: any) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.15 },
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const getDirection = () => {
    switch (direction) {
      case "up":
        return "translate-y-12";
      case "down":
        return "-translate-y-12";
      case "left":
        return "translate-x-12";
      case "right":
        return "-translate-x-12";
      default:
        return "translate-y-0";
    }
  };

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-[1200ms] ease-[cubic-bezier(0.215,0.61,0.355,1)] ${
        isVisible
          ? "opacity-100 translate-y-0 translate-x-0 blur-0"
          : `opacity-0 blur-sm ${getDirection()}`
      } ${className}`}
    >
      {children}
    </div>
  );
};

const FeatureItem = ({ title, desc, index, isVisible }: any) => (
  <div
    style={{ transitionDelay: `${index * 150}ms` }}
    className={`group relative py-8 border-t border-black/5 transition-all duration-1000 ease-out ${
      isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
    }`}
  >
    <div className="flex flex-col md:flex-row gap-4 md:gap-12">
      <span className="text-[10px] font-bold tracking-[0.3em] text-amber-600/60 uppercase tabular-nums pt-1.5">
        0{index + 1}
      </span>
      <div className="flex-1">
        <h4 className="text-2xl font-light tracking-tight text-slate-900 group-hover:text-amber-800 transition-colors duration-300">
          {title}
        </h4>
        <p className="mt-3 text-slate-500 max-w-md text-[15px] leading-relaxed opacity-0 group-hover:opacity-100 -translate-y-2 group-hover:translate-y-0 transition-all duration-500">
          {desc}
        </p>
      </div>
    </div>
  </div>
);

const faqs = [
  {
    question: "What interior design services do you offer?",
    answer:
      "At Nganda Crib, we specialize in transforming residential and commercial spaces with services like office partitions, fit-out solutions, gypsum ceiling installations, professional painting, and custom 3D logos and signage.",
  },
  {
    question: "How much does it cost to renovate or design a space?",
    answer:
      "The cost depends on the specific scope of the project, including the size of the space and materials used. We provide customized quotes based on your initial consultation.",
  },
  {
    question: "How long does it take to complete a project?",
    answer:
      "Smaller fit-outs take 2-4 weeks, while larger commercial designs can take 6-8 weeks. We provide clear timelines during the planning stage.",
  },
  {
    question: "Can you handle both residential and commercial projects?",
    answer:
      "Yes, we specialize in both. Whether it is a productive office space or a comfortable home, we tailor our solutions to your vision.",
  },
];

const features = [
  {
    title: "Expertise & Experience",
    desc: "A legacy of high-quality transformations for residential and commercial landmarks.",
  },
  {
    title: "Client-Focused Designs",
    desc: "Architecture and interiors tailored to the rhythm of your unique lifestyle.",
  },
  {
    title: "Attention to Detail",
    desc: "From the grain of the wood to the angle of light—flawless execution is our baseline.",
  },
];

export default function ContactPage() {
  const [featuresVisible, setFeaturesVisible] = useState(false);
  const featuresRef = useRef(null);
  const [bookingOpen, setBookingOpen] = useState(false);

  const [contactForm, setContactForm] = useState({ name: "", email: "", message: "" });
  const [contactLoading, setContactLoading] = useState(false);
  const [contactSuccess, setContactSuccess] = useState(false);
  const [contactError, setContactError] = useState("");

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setContactError("");
    if (!contactForm.name || !contactForm.email || !contactForm.message) {
      setContactError("Please fill in all fields.");
      return;
    }
    setContactLoading(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(contactForm),
      });
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Failed to send message");
      }
      setContactSuccess(true);
      setContactForm({ name: "", email: "", message: "" });
    } catch (err) {
      setContactError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setContactLoading(false);
    }
  };

  const phoneNumber = "+254 700 193 799";
  const whatsappNumber = "+254700193799";
  const starterMessage = encodeURIComponent(
    "Hello Victor, I'm interested in starting a project with Nganda Crib. I'd love to discuss some interior design ideas for my space.",
  );
  const whatsappUrl = `https://wa.me/${whatsappNumber.replace("+", "")}?text=${starterMessage}`;

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setFeaturesVisible(true);
      },
      { threshold: 0.1 },
    );
    if (featuresRef.current) observer.observe(featuresRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <main className="bg-surface overflow-x-hidden">
      <PageHeroSecrion
        title="Contact"
        description="Start a Conversation"
        url="/assets/images/contactpage.jpg"
      />

      <section className="px-4 py-24 lg:py-40">
        <div className="container mx-auto">
          <Reveal direction="down" className="mb-16">
            <SectionHeading
              eyebrow="Let's start a project together"
              title=" Start a"
              highlight=" Project"
            />
          </Reveal>

          <div className="flex w-full flex-col gap-8 lg:flex-row items-stretch">
            <Reveal
              direction="right"
              delay={200}
              className="w-full lg:w-3/5 flex"
            >
              <div className="relative w-full h-full bg-white p-8 lg:p-16 shadow-sm border border-black/5 flex flex-col justify-between overflow-hidden">
                {/* Decorative Element: Subtle gold corner accent */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-amber-600/5 rounded-bl-full -mr-16 -mt-16 pointer-events-none" />

                <div className="relative z-10">
                  <div className="mb-12">
                    <h3 className="text-sm font-bold uppercase tracking-[0.3em] text-amber-600 mb-2">
                      Inquiry Form
                    </h3>
                    <p className="text-slate-400 font-light italic text-sm">
                      Please fill in the details below and we will get back to
                      you within 24 hours.
                    </p>
                  </div>

                  {contactSuccess ? (
                    <div className="flex flex-col items-center text-center py-10 gap-4">
                      <div className="w-16 h-16 rounded-full bg-emerald-50 flex items-center justify-center">
                        <CheckCircle size={32} className="text-emerald-500" />
                      </div>
                      <h3 className="text-xl font-light text-slate-900">Message Sent</h3>
                      <p className="text-slate-500 text-sm leading-relaxed max-w-xs">
                        Thank you! We&apos;ve received your inquiry and will get back to you within 24 hours.
                      </p>
                      <Btn
                        variant="link"
                        size="sm"
                        onClick={() => setContactSuccess(false)}
                        className="mt-2"
                      >
                        Send another message
                      </Btn>
                    </div>
                  ) : (
                    <form onSubmit={handleContactSubmit} className="space-y-10">
                      {contactError && (
                        <p className="text-red-600 text-[11px] bg-red-50 border border-red-200 px-4 py-3">
                          {contactError}
                        </p>
                      )}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <Input
                          label="Full Name"
                          required
                          value={contactForm.name}
                          onChange={(e) => setContactForm((f) => ({ ...f, name: e.target.value }))}
                          placeholder="John Doe"
                        />
                        <Input
                          label="Email"
                          required
                          type="email"
                          value={contactForm.email}
                          onChange={(e) => setContactForm((f) => ({ ...f, email: e.target.value }))}
                          placeholder="john@example.com"
                        />
                      </div>
                      <Textarea
                        label="Message"
                        required
                        rows={4}
                        value={contactForm.message}
                        onChange={(e) => setContactForm((f) => ({ ...f, message: e.target.value }))}
                        placeholder="Tell us about your project..."
                      />
                      <div className="flex flex-col sm:flex-row gap-3">
                        <Btn
                          type="submit"
                          disabled={contactLoading}
                          className="flex-1"
                        >
                          {contactLoading ? "Sending…" : "Submit Inquiry"}
                        </Btn>
                        <Btn
                          type="button"
                          variant="secondary"
                          onClick={() => setBookingOpen(true)}
                          className="flex-1"
                        >
                          Book Consultation
                        </Btn>
                      </div>
                    </form>
                  )}

                </div>

                {/* Decorative Bottom Detail */}
                <div className="mt-12 pt-8 border-t border-slate-100 flex items-center justify-between text-[9px] uppercase tracking-[0.2em] text-slate-400 font-medium">
                  <span>Nganda Crib © 2026</span>
                  <span className="flex items-center gap-2">
                    <div className="h-1 w-1 rounded-full bg-amber-600" />{" "}
                    Bespoke Interiors
                  </span>
                </div>
              </div>
            </Reveal>

            <Reveal direction="left" delay={400} className="w-full lg:w-2/5">
              <div className="group relative w-full h-full group overflow-hidden bg-slate-900 p-10 lg:p-14 shadow-2xl flex flex-col justify-between">
                <div className="absolute -right-20 -top-20 h-64 w-64 bg-amber-600/10 blur-[100px] group-hover:opacity-100 transition-opacity opacity-50"></div>

                <div className="relative z-10 h-full flex flex-col justify-between">
                  <div className="flex justify-between items-start mb-12">
                    <div className="flex flex-col gap-1">
                      <span className="text-[10px] font-black uppercase tracking-[0.3em] text-amber-600">
                        Availability
                      </span>
                      <div className="flex items-center gap-2">
                        <span className="relative flex h-2 w-2">
                          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-20"></span>
                          <span className="relative inline-flex h-full w-full rounded-full bg-emerald-500"></span>
                        </span>
                        <p className="text-[10px] font-medium text-white/40 uppercase tracking-tighter">
                          Active now
                        </p>
                      </div>
                    </div>
                    <div className="h-10 w-10 border border-white/10 flex items-center justify-center bg-white/5 text-white/30 text-xs italic font-serif">
                      VN
                    </div>
                  </div>

                  <div className="relative mb-10 flex justify-center">
                    <div className="relative p-2 h-40 w-40">
                      <div className="absolute inset-0 rounded-full border border-amber-600/20 group-hover:rotate-180 transition-transform duration-[4s] ease-linear"></div>
                      <div className="relative h-full w-full rounded-full overflow-hidden">
                        <Image
                          alt="Victor Nganda"
                          src="/assets/images/Victornganda.jpg"
                          fill
                          className="object-cover filter grayscale group-hover:grayscale-0 transition-all duration-1000"
                          sizes="160px"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="text-center space-y-4 mb-10">
                    <h4 className="text-2xl font-light text-white tracking-tight">
                      Victor Nganda
                    </h4>
                    <div className="h-px w-8 bg-amber-600/50 mx-auto"></div>
                    <p className="text-sm leading-relaxed text-slate-400 font-light italic">
                      "We curate emotions through architecture. Let's build
                      something remarkable."
                    </p>
                  </div>

                  {/* STRATEGIC CONTACT SECTION */}
                  <div className="space-y-4 mb-10">
                    {/* Call Option */}
                    <div className="flex flex-col items-center">
                      <span className="text-[9px] uppercase tracking-[0.4em] text-white/30 mb-2">
                        Direct Line
                      </span>
                      <a
                        href={`tel:${phoneNumber}`}
                        className="text-white hover:text-amber-500 transition-colors text-lg font-light tracking-widest flex items-center gap-3 tabular-nums"
                      >
                        <Phone size={14} className="text-amber-600" />
                        {phoneNumber}
                      </a>
                    </div>

                    <div className="h-px w-4 bg-white/10 mx-auto my-4"></div>

                    {/* WhatsApp Button */}
                    <div className="flex justify-center">
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full flex justify-center items-center gap-3 bg-white/5 border border-white/10 px-6 py-4 text-white text-[10px] uppercase tracking-[0.2em] font-bold hover:bg-amber-600 hover:border-amber-600 transition-all duration-500 group/wa"
                      >
                        <FaWhatsapp className="text-lg text-emerald-500 group-hover/wa:text-white transition-colors" />
                        Chat on WhatsApp
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center justify-center gap-8 border-t border-white/5 pt-8">
                    {[
                      SlSocialInstagram,
                      SlSocialGoogle,
                      SlSocialFacebook,
                      SlSocialYoutube,
                    ].map((Icon, i) => (
                      <a
                        key={i}
                        href="#"
                        className="text-white/30 hover:text-amber-600 transition-colors duration-300"
                      >
                        <Icon className="text-xl" />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ... (Rest of the Distinction and FAQ sections remain exactly the same) */}
      <section
        ref={featuresRef}
        className="px-4 py-24 lg:py-40 bg-white border-y border-black/5"
      >
        <div className="container mx-auto">
          <div className="flex flex-col lg:flex-row gap-20 items-center">
            <div className="w-full lg:w-1/2">
              <Reveal isVisible={featuresVisible}>
                <SectionHeading
                  eyebrow="The Distinction"
                  title="Crafting Spaces That"
                  highlight="Define You"
                />
              </Reveal>
              <div className="mt-12">
                {features.map((item, i) => (
                  <FeatureItem
                    key={i}
                    index={i}
                    title={item.title}
                    desc={item.desc}
                    isVisible={featuresVisible}
                  />
                ))}
              </div>
            </div>

            <div className="w-full lg:w-1/2">
              <Reveal
                direction="left"
                delay={300}
                className="relative aspect-square w-full max-w-xl mx-auto overflow-hidden shadow-2xl"
              >
                <Image
                  src="https://images.unsplash.com/photo-1679862342541-e408d4f3ab80?q=80&w=1200"
                  alt="Modern Interior Design"
                  fill
                  className="grayscale hover:grayscale-0 transition-all duration-[2s] scale-105 hover:scale-100 object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute top-0 left-0 bg-amber-600 p-6 text-white z-20 shadow-xl">
                  <span className="text-sm font-bold italic tracking-tighter">
                    Est. 2009
                  </span>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 lg:py-40 container mx-auto px-4">
        <Reveal className="mb-16">
          <SectionHeading
            eyebrow="Assistance"
            title="Common"
            highlight="Inquiries"
          />
        </Reveal>

        <div className="flex flex-col lg:flex-row gap-20 items-start">
          <div className="w-full lg:w-1/2">
            <Accordion type="single" collapsible className="space-y-0 w-full">
              {faqs.map((faq, i) => (
                <AccordionItem
                  value={`item-${i}`}
                  key={i}
                  className="group border-b border-slate-200 transition-colors duration-500 hover:bg-slate-50/50 px-2"
                >
                  <AccordionTrigger className="flex flex-1 justify-between gap-4 py-8 text-left transition-all hover:no-underline">
                    <div className="flex items-start gap-8">
                      <span className="text-[10px] tabular-nums font-bold text-amber-600 pt-1.5 opacity-50 group-data-[state=open]:opacity-100 transition-opacity">
                        {i < 9 ? `0${i + 1}` : i + 1}
                      </span>
                      <h3 className="text-xl font-light tracking-tight text-slate-800 group-hover:text-amber-800 transition-colors duration-300">
                        {faq.question}
                      </h3>
                    </div>

                    <div className="relative h-5 w-5 flex items-center justify-center">
                      <div className="absolute h-[1px] w-full bg-amber-600 transition-transform duration-500 ease-in-out group-data-[state=open]:rotate-180" />
                      <div className="absolute h-full w-[1px] bg-amber-600 transition-transform duration-500 ease-in-out group-data-[state=open]:rotate-90 group-data-[state=open]:opacity-0" />
                    </div>
                  </AccordionTrigger>

                  <AccordionContent className="overflow-hidden data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down">
                    <div className="pb-8 pl-16 pr-12 transition-all duration-700 ease-in-out">
                      <div className="relative transform transition-all duration-700 data-[state=open]:translate-y-0 data-[state=closed]:translate-y-4">
                        <div className="absolute -left-8 top-0 bottom-0 w-px bg-gradient-to-b from-amber-600/40 to-transparent" />
                        <p className="text-[15px] leading-relaxed text-slate-500 font-light max-w-lg opacity-0 group-data-[state=open]:opacity-100 transition-opacity duration-1000 delay-100">
                          {faq.answer}
                        </p>
                        <div className="mt-6 flex items-center gap-2 opacity-0 group-data-[state=open]:opacity-100 transition-opacity duration-1000 delay-300">
                          <div className="h-[1px] w-4 bg-amber-600/20" />
                          <span className="text-[9px] uppercase tracking-widest text-amber-700/60 font-medium">
                            Refined Design
                          </span>
                        </div>
                      </div>
                    </div>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>

          <Reveal
            direction="left"
            delay={400}
            className="w-full lg:w-1/2 relative"
          >
            <div className="absolute -top-10 -right-10 w-64 h-64 border-r border-t border-amber-600/20" />
            <div className="relative aspect-[4/5] md:aspect-[5/4] overflow-hidden shadow-2xl group">
              <Image
                src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=1200"
                alt="Luxury Interior"
                fill
                className="object-cover transition-transform duration-[3s] group-hover:scale-110"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute bottom-0 inset-x-0 p-10 bg-slate-900/60 backdrop-blur-lg text-white border-t border-white/10">
                <p className="text-amber-500 text-[10px] uppercase tracking-[0.3em] font-bold mb-2">
                  The Signature Experience
                </p>
                <h3 className="text-3xl font-serif italic mb-4">
                  Elevate Your Lifestyle
                </h3>
                <button className="flex items-center gap-4 text-[10px] uppercase tracking-widest hover:text-amber-500 transition-colors">
                  <span className="h-px w-8 bg-amber-600" /> View Portfolio
                </button>
              </div>
            </div>
            {/* Small Floating "Seal of Quality" */}
            <div className="absolute -top-10 lg:-top-6 -left-3 lg:-left-6 h-32 w-32 rounded-full border border-amber-600/30 flex items-center justify-center p-2 bg-white/80 backdrop-blur-sm shadow-xl xl:flex">
              <div className="h-full w-full rounded-full border border-dashed border-amber-600/50 flex items-center justify-center text-center p-4">
                <span className="text-[9px] uppercase tracking-tighter text-slate-800 font-bold leading-tight">
                  Bespoke <br /> Craftsmanship <br /> Guaranteed
                </span>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <BookingModal isOpen={bookingOpen} onClose={() => setBookingOpen(false)} />
    </main>
  );
}
