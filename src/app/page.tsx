"use client";

import Image from "next/image";
import { motion, useInView } from "framer-motion";
import {
  ArrowRight,
  BadgeCheck,
  Building2,
  Calculator,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Factory,
  Landmark,
  MapPin,
  Phone,
  Star,
  TrendingUp,
  Users,
  Wallet,
  Warehouse,
  MessageCircle,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";

type Property = {
  id: number;
  title: string;
  location: string;
  tenant: string;
  roi: number;
  leaseYears: number;
  valueCr: number;
  type: "Retail" | "Office" | "Industrial" | "Land";
  image: string;
};

const trustItems = [
  { label: "4.9 Google Rating", icon: Star },
  { label: "327+ Client Reviews", icon: Users },
  { label: "Commercial Property Experts", icon: Building2 },
  { label: "Pune Market Specialists", icon: MapPin },
];

const credibilityMetrics = [
  { label: "Years of Commercial Expertise", value: 16, suffix: "+" },
  { label: "Investment Deals Closed", value: 1240, suffix: "+" },
  { label: "Assets Under Advisory", value: 280, suffix: "+" },
  { label: "Investor Satisfaction", value: 98, suffix: "%" },
];

const services = [
  {
    title: "Pre-Leased Commercial Investment",
    desc: "Institutional-grade pre-leased assets with stable yields and long-duration tenant profiles.",
    icon: Landmark,
  },
  {
    title: "Corporate Office Leasing",
    desc: "Strategic leasing support for enterprise teams expanding across Pune's prime corridors.",
    icon: Building2,
  },
  {
    title: "Industrial & Warehouse Properties",
    desc: "Operationally efficient industrial parks and logistics-ready warehousing with strong occupancy demand.",
    icon: Warehouse,
  },
  {
    title: "Commercial Land Investment",
    desc: "High-potential land parcels aligned with infrastructure growth and future zoning value.",
    icon: Factory,
  },
  {
    title: "NRI Property Investment",
    desc: "Remote, compliant, and transparent advisory for global investors entering Pune's CRE market.",
    icon: Wallet,
  },
  {
    title: "Property Buying & Selling",
    desc: "Complete transaction orchestration including due diligence, valuation, and closing support.",
    icon: TrendingUp,
  },
];

const properties: Property[] = [
  {
    id: 1,
    title: "Retail Showroom - Baner",
    location: "Baner",
    tenant: "Global Retail Brand",
    roi: 8.5,
    leaseYears: 9,
    valueCr: 8.2,
    type: "Retail",
    image:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 2,
    title: "Grade-A Office Floor - Kharadi",
    location: "Kharadi",
    tenant: "Fortune 500 IT Firm",
    roi: 9.2,
    leaseYears: 12,
    valueCr: 13.6,
    type: "Office",
    image:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 3,
    title: "Logistics Hub - Chakan",
    location: "Chakan",
    tenant: "National E-commerce Operator",
    roi: 9.8,
    leaseYears: 10,
    valueCr: 17.4,
    type: "Industrial",
    image:
      "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 4,
    title: "Commercial Plot - Hinjawadi Phase 3",
    location: "Hinjawadi",
    tenant: "Development-Ready Parcel",
    roi: 8.1,
    leaseYears: 8,
    valueCr: 11.1,
    type: "Land",
    image:
      "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 5,
    title: "High Street Retail Block - Viman Nagar",
    location: "Viman Nagar",
    tenant: "Premium Lifestyle Chain",
    roi: 8.9,
    leaseYears: 11,
    valueCr: 9.7,
    type: "Retail",
    image:
      "https://images.unsplash.com/photo-1460472178825-e5240623afd5?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 6,
    title: "Enterprise Office Campus - Magarpatta",
    location: "Magarpatta",
    tenant: "Global Consulting Group",
    roi: 8.7,
    leaseYears: 9,
    valueCr: 22.5,
    type: "Office",
    image:
      "https://images.unsplash.com/photo-1489515217757-5fd1be406fef?auto=format&fit=crop&w=1200&q=80",
  },
];

const investorBenefits = [
  "High ROI Opportunities",
  "Verified Commercial Properties",
  "Deep Pune Market Expertise",
  "End-to-End Transaction Support",
  "Trusted by Investors",
];

const testimonials = [
  {
    name: "Ankit Mehra",
    role: "HNWI Investor",
    quote:
      "Metropedia helped us secure a pre-leased office asset with excellent tenant quality and disciplined deal execution.",
    rating: 5,
  },
  {
    name: "Priya Kulkarni",
    role: "NRI Investor, Dubai",
    quote:
      "I closed my Pune investment remotely with complete confidence. Their documentation and reporting were exceptional.",
    rating: 5,
  },
  {
    name: "Sandeep Shah",
    role: "Corporate Expansion Lead",
    quote:
      "Their market intelligence and negotiation support reduced our leasing cycle significantly while improving long-term value.",
    rating: 5,
  },
];

const insights = [
  "Why Pune Is a Top Commercial Real Estate Market in India",
  "Benefits of Investing in Pre-Leased Commercial Assets",
  "Commercial Rental Yield Trends Across Pune in 2026",
  "Top Investment Zones: Baner, Kharadi, Hinjawadi, and Beyond",
];

const gallery = [
  {
    title: "Commercial Towers",
    image:
      "https://images.unsplash.com/photo-1448630360428-65456885c650?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Retail Showrooms",
    image:
      "https://images.unsplash.com/photo-1555636222-cae831e670b3?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Premium Office Spaces",
    image:
      "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Industrial Assets",
    image:
      "https://images.unsplash.com/photo-1565793298595-6a879b1d9492?auto=format&fit=crop&w=1200&q=80",
  },
];

function MotionSection({
  children,
  className,
  id,
}: {
  children: React.ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <motion.section
      id={id}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.section>
  );
}

function Counter({ target, suffix }: { target: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const duration = 1400;
    const start = performance.now();

    const step = (time: number) => {
      const progress = Math.min((time - start) / duration, 1);
      setCount(Math.floor(progress * target));
      if (progress < 1) requestAnimationFrame(step);
    };

    requestAnimationFrame(step);
  }, [inView, target]);

  return (
    <span ref={ref} className="text-4xl font-semibold text-white sm:text-5xl">
      {count}
      {suffix}
    </span>
  );
}

export default function Home() {
  const [roiFilter, setRoiFilter] = useState<string>("all");
  const [locationFilter, setLocationFilter] = useState<string>("all");
  const [typeFilter, setTypeFilter] = useState<string>("all");

  const [investmentAmount, setInvestmentAmount] = useState(20000000);
  const [monthlyRent, setMonthlyRent] = useState(180000);
  const [maintenance, setMaintenance] = useState(25000);

  const [activeTestimonial, setActiveTestimonial] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  const filteredProperties = useMemo(() => {
    return properties.filter((property) => {
      const matchesRoi =
        roiFilter === "all"
          ? true
          : roiFilter === "high"
            ? property.roi >= 9
            : property.roi < 9;
      const matchesLocation =
        locationFilter === "all" ? true : property.location === locationFilter;
      const matchesType = typeFilter === "all" ? true : property.type === typeFilter;
      return matchesRoi && matchesLocation && matchesType;
    });
  }, [locationFilter, roiFilter, typeFilter]);

  const annualIncome = monthlyRent * 12;
  const annualMaintenance = maintenance * 12;
  const netProfit = annualIncome - annualMaintenance;
  const expectedRoi = (netProfit / investmentAmount) * 100;

  return (
    <main className="overflow-x-hidden">
      <section className="relative flex min-h-screen items-end overflow-hidden bg-[#0f1625]">
        <Image
          src="https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&w=2000&q=80"
          alt="Pune commercial skyline"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0c131f]/95 via-[#0c131f]/75 to-[#0c131f]/30" />
        <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-black/50 to-transparent" />

        <div className="relative z-10 w-full section-pad pb-12 sm:pb-16 lg:pb-20">
          <div className="mx-auto max-w-7xl">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="mb-5 inline-flex rounded-full border border-[#c7a35f]/40 bg-white/10 px-5 py-2 text-xs font-semibold tracking-[0.2em] text-[#f4e5c6] sm:text-sm"
            >
              METROPEDIA & CO | COMMERCIAL REAL ESTATE ADVISORY
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="max-w-3xl text-4xl leading-tight text-white sm:text-5xl lg:text-7xl"
            >
              Invest in Pune&apos;s Most Profitable Commercial Properties
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="mt-6 max-w-2xl text-base text-[#d4dae5] sm:text-lg"
            >
              Premium pre-leased investment opportunities and corporate leasing
              solutions with high ROI.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.25 }}
              className="mt-10 flex flex-wrap gap-4"
            >
              <a
                href="#contact"
                className="group inline-flex items-center gap-2 rounded-full bg-[#c7a35f] px-6 py-3 font-semibold text-[#101826] transition hover:bg-[#d8b77a]"
              >
                Schedule Investment Consultation
                <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
              </a>
              <a
                href="#opportunities"
                className="inline-flex items-center rounded-full border border-white/50 px-6 py-3 font-semibold text-white transition hover:border-[#c7a35f] hover:text-[#f4e5c6]"
              >
                Explore Investment Opportunities
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.35 }}
              className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-4"
            >
              {trustItems.map(({ label, icon: Icon }) => (
                <div
                  key={label}
                  className="glass-card flex items-center gap-3 rounded-2xl px-4 py-3 text-sm text-white"
                >
                  <Icon className="h-4 w-4 text-[#e6d6b6]" />
                  <span>{label}</span>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      <MotionSection className="section-pad bg-[#101826]">
        <div className="mx-auto grid max-w-7xl gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {credibilityMetrics.map((metric) => (
            <div key={metric.label} className="rounded-2xl border border-white/10 bg-white/[0.04] p-6">
              <Counter target={metric.value} suffix={metric.suffix} />
              <p className="mt-3 text-sm text-[#c9cfda]">{metric.label}</p>
            </div>
          ))}
        </div>
      </MotionSection>

      <MotionSection id="services" className="section-pad">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 text-center">
            <p className="text-sm font-semibold tracking-[0.2em] text-[#8f6f32]">INVESTMENT SERVICES</p>
            <h2 className="mt-2 text-4xl text-[#0f1625] sm:text-5xl">Advisory for Capital, Leasing, and Growth</h2>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, idx) => {
              const Icon = service.icon;
              return (
                <motion.article
                  key={service.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: idx * 0.05 }}
                  className="group rounded-2xl border border-[#d7d2c6] bg-white/70 p-6 shadow-lg shadow-[#101826]/5 transition hover:-translate-y-1 hover:border-[#c7a35f] hover:shadow-[#c7a35f]/20"
                >
                  <Icon className="h-8 w-8 text-[#8f6f32]" />
                  <h3 className="mt-4 text-2xl text-[#101826]">{service.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#4c5566]">{service.desc}</p>
                </motion.article>
              );
            })}
          </div>
        </div>
      </MotionSection>

      <MotionSection id="opportunities" className="section-pad bg-[#0e1522] text-white">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="text-sm font-semibold tracking-[0.2em] text-[#e7d8b9]">FEATURED OPPORTUNITIES</p>
              <h2 className="mt-2 text-4xl sm:text-5xl">Institutional-Grade Investment Inventory</h2>
            </div>
            <div className="grid w-full gap-3 sm:w-auto sm:grid-cols-3">
              <select
                value={roiFilter}
                onChange={(e) => setRoiFilter(e.target.value)}
                className="rounded-xl border border-white/30 bg-white/10 px-4 py-2 text-sm text-white focus:outline-none"
              >
                <option className="text-black" value="all">All ROI</option>
                <option className="text-black" value="high">9% and above</option>
                <option className="text-black" value="steady">Below 9%</option>
              </select>
              <select
                value={locationFilter}
                onChange={(e) => setLocationFilter(e.target.value)}
                className="rounded-xl border border-white/30 bg-white/10 px-4 py-2 text-sm text-white focus:outline-none"
              >
                <option className="text-black" value="all">All Locations</option>
                {Array.from(new Set(properties.map((p) => p.location))).map((location) => (
                  <option className="text-black" key={location} value={location}>
                    {location}
                  </option>
                ))}
              </select>
              <select
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
                className="rounded-xl border border-white/30 bg-white/10 px-4 py-2 text-sm text-white focus:outline-none"
              >
                <option className="text-black" value="all">All Types</option>
                <option className="text-black" value="Retail">Retail</option>
                <option className="text-black" value="Office">Office</option>
                <option className="text-black" value="Industrial">Industrial</option>
                <option className="text-black" value="Land">Land</option>
              </select>
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {filteredProperties.map((property) => (
              <article
                key={property.id}
                className="overflow-hidden rounded-2xl border border-white/15 bg-white/[0.04] transition hover:-translate-y-1"
              >
                <div className="relative h-52">
                  <Image src={property.image} alt={property.title} fill className="object-cover" />
                </div>
                <div className="space-y-2 p-5">
                  <h3 className="text-2xl">{property.title}</h3>
                  <p className="text-sm text-[#cfD6e4]">Tenant: {property.tenant}</p>
                  <div className="grid grid-cols-3 gap-2 pt-3 text-sm">
                    <div className="rounded-lg bg-white/10 p-2">
                      <p className="text-xs text-[#aeb7c6]">ROI</p>
                      <p className="font-semibold text-[#f5dfb0]">{property.roi}%</p>
                    </div>
                    <div className="rounded-lg bg-white/10 p-2">
                      <p className="text-xs text-[#aeb7c6]">Lease</p>
                      <p className="font-semibold">{property.leaseYears} Years</p>
                    </div>
                    <div className="rounded-lg bg-white/10 p-2">
                      <p className="text-xs text-[#aeb7c6]">Value</p>
                      <p className="font-semibold">₹{property.valueCr} Cr</p>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </MotionSection>

      <MotionSection className="section-pad">
        <div className="mx-auto grid max-w-7xl gap-10 rounded-3xl bg-white p-6 shadow-2xl shadow-[#101826]/10 sm:p-10 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <p className="text-sm font-semibold tracking-[0.2em] text-[#8f6f32]">ROI CALCULATOR</p>
            <h2 className="mt-2 text-4xl text-[#101826] sm:text-5xl">Estimate Returns Before You Invest</h2>
            <p className="mt-4 max-w-2xl text-[#4c5566]">
              Use this investment snapshot to benchmark annual yield and net returns
              across pre-leased opportunities.
            </p>

            <div className="mt-8 space-y-6">
              <label className="block">
                <div className="mb-2 flex justify-between text-sm font-medium text-[#101826]">
                  <span>Investment Amount</span>
                  <span>₹{(investmentAmount / 10000000).toFixed(2)} Cr</span>
                </div>
                <input
                  type="range"
                  min={5000000}
                  max={100000000}
                  step={500000}
                  value={investmentAmount}
                  onChange={(e) => setInvestmentAmount(Number(e.target.value))}
                  className="h-2 w-full cursor-pointer appearance-none rounded-full bg-[#d8d2c4] accent-[#8f6f32]"
                />
              </label>

              <label className="block">
                <div className="mb-2 flex justify-between text-sm font-medium text-[#101826]">
                  <span>Monthly Rent</span>
                  <span>₹{monthlyRent.toLocaleString("en-IN")}</span>
                </div>
                <input
                  type="range"
                  min={25000}
                  max={900000}
                  step={5000}
                  value={monthlyRent}
                  onChange={(e) => setMonthlyRent(Number(e.target.value))}
                  className="h-2 w-full cursor-pointer appearance-none rounded-full bg-[#d8d2c4] accent-[#8f6f32]"
                />
              </label>

              <label className="block">
                <div className="mb-2 flex justify-between text-sm font-medium text-[#101826]">
                  <span>Maintenance Cost (Monthly)</span>
                  <span>₹{maintenance.toLocaleString("en-IN")}</span>
                </div>
                <input
                  type="range"
                  min={3000}
                  max={120000}
                  step={1000}
                  value={maintenance}
                  onChange={(e) => setMaintenance(Number(e.target.value))}
                  className="h-2 w-full cursor-pointer appearance-none rounded-full bg-[#d8d2c4] accent-[#8f6f32]"
                />
              </label>
            </div>
          </div>

          <div className="rounded-2xl bg-[#101826] p-6 text-white sm:p-8">
            <div className="inline-flex rounded-full bg-white/10 p-3">
              <Calculator className="h-6 w-6 text-[#f3dca9]" />
            </div>
            <p className="mt-4 text-sm tracking-[0.2em] text-[#cfd6e4]">INVESTMENT OUTPUT</p>
            <div className="mt-6 space-y-5">
              <div className="rounded-xl border border-white/15 bg-white/5 p-4">
                <p className="text-xs text-[#cfd6e4]">Expected Annual ROI</p>
                <p className="text-3xl text-[#f3dca9]">{expectedRoi.toFixed(2)}%</p>
              </div>
              <div className="rounded-xl border border-white/15 bg-white/5 p-4">
                <p className="text-xs text-[#cfd6e4]">Net Annual Profit</p>
                <p className="text-3xl text-[#f3dca9]">₹{netProfit.toLocaleString("en-IN")}</p>
              </div>
              <p className="text-xs text-[#9ca7bc]">
                Indicative calculation for decision support only. Final returns vary by
                lease terms, taxes, vacancy risk, and financing.
              </p>
            </div>
          </div>
        </div>
      </MotionSection>

      <MotionSection className="section-pad bg-[#0f1625] text-white">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-4xl sm:text-5xl">Why Investors Choose Metropedia & Co</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {investorBenefits.map((benefit) => (
              <div key={benefit} className="rounded-2xl border border-white/20 bg-white/5 p-5">
                <CheckCircle2 className="h-6 w-6 text-[#f2ddb0]" />
                <p className="mt-3 text-sm font-semibold text-[#dce2ed]">{benefit}</p>
              </div>
            ))}
          </div>
        </div>
      </MotionSection>

      <MotionSection className="section-pad">
        <div className="mx-auto max-w-5xl rounded-3xl bg-white p-6 shadow-2xl shadow-[#101826]/10 sm:p-10">
          <p className="text-center text-sm font-semibold tracking-[0.2em] text-[#8f6f32]">CLIENT TESTIMONIALS</p>
          <h2 className="mt-2 text-center text-4xl text-[#101826] sm:text-5xl">Trusted by Serious Investors</h2>

          <div className="mt-8 rounded-2xl bg-[#101826] p-6 text-white sm:p-8">
            <div className="mb-4 flex gap-1">
              {Array.from({ length: testimonials[activeTestimonial].rating }).map((_, idx) => (
                <Star key={idx} className="h-5 w-5 fill-[#f2ddb0] text-[#f2ddb0]" />
              ))}
            </div>
            <p className="text-xl leading-relaxed">“{testimonials[activeTestimonial].quote}”</p>
            <p className="mt-6 font-semibold text-[#f3dca9]">{testimonials[activeTestimonial].name}</p>
            <p className="text-sm text-[#d2d9e6]">{testimonials[activeTestimonial].role}</p>
          </div>

          <div className="mt-6 flex items-center justify-center gap-3">
            <button
              onClick={() => setActiveTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length)}
              className="rounded-full border border-[#c7a35f] p-2 text-[#8f6f32] transition hover:bg-[#f5f1e8]"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            {testimonials.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setActiveTestimonial(idx)}
                className={`h-2.5 w-8 rounded-full transition ${
                  idx === activeTestimonial ? "bg-[#8f6f32]" : "bg-[#d7d2c6]"
                }`}
                aria-label={`View testimonial ${idx + 1}`}
              />
            ))}
            <button
              onClick={() => setActiveTestimonial((prev) => (prev + 1) % testimonials.length)}
              className="rounded-full border border-[#c7a35f] p-2 text-[#8f6f32] transition hover:bg-[#f5f1e8]"
              aria-label="Next testimonial"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </MotionSection>

      <MotionSection className="section-pad bg-[#f0ece2]">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-semibold tracking-[0.2em] text-[#8f6f32]">PUNE INVESTMENT INSIGHTS</p>
          <h2 className="mt-2 text-4xl text-[#101826] sm:text-5xl">Data-Driven Intelligence for Better Capital Decisions</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {insights.map((topic) => (
              <article
                key={topic}
                className="rounded-2xl border border-[#d7d2c6] bg-white p-6 shadow-lg shadow-[#101826]/5"
              >
                <p className="text-lg text-[#101826]">{topic}</p>
                <a href="#" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#8f6f32]">
                  Read insight <ArrowRight className="h-4 w-4" />
                </a>
              </article>
            ))}
          </div>
        </div>
      </MotionSection>

      <MotionSection className="section-pad bg-[#0e1522] text-white">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-semibold tracking-[0.2em] text-[#e7d8b9]">IMMERSIVE GALLERY</p>
          <h2 className="mt-2 text-4xl sm:text-5xl">Commercial Spaces That Drive Value</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {gallery.map((item, idx) => (
              <div key={item.title} className={`group relative overflow-hidden rounded-2xl ${idx === 0 ? "sm:row-span-2" : ""}`}>
                <div className={`relative ${idx === 0 ? "h-[28rem]" : "h-56 sm:h-[13.5rem]"}`}>
                  <Image src={item.image} alt={item.title} fill className="object-cover transition duration-500 group-hover:scale-105" />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                <p className="absolute bottom-4 left-4 text-xl">{item.title}</p>
              </div>
            ))}
          </div>
        </div>
      </MotionSection>

      <MotionSection id="contact" className="section-pad">
        <div className="mx-auto grid max-w-7xl gap-8 rounded-3xl bg-white p-6 shadow-2xl shadow-[#101826]/10 sm:p-10 lg:grid-cols-2">
          <div>
            <p className="text-sm font-semibold tracking-[0.2em] text-[#8f6f32]">CONTACT & CONSULTATION</p>
            <h2 className="mt-2 text-4xl text-[#101826] sm:text-5xl">Book Your Investment Consultation</h2>
            <p className="mt-4 text-[#4c5566]">
              Connect with Pune&apos;s specialist team for pre-leased investments,
              portfolio strategy, and corporate leasing advisory.
            </p>

            <div className="mt-6 space-y-3 text-sm text-[#263247]">
              <a href="tel:+919876543210" className="flex items-center gap-3 rounded-xl border border-[#d8d2c4] p-3 hover:border-[#c7a35f]">
                <Phone className="h-4 w-4 text-[#8f6f32]" /> +91 98765 43210
              </a>
              <a
                href="https://wa.me/919876543210"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 rounded-xl border border-[#d8d2c4] p-3 hover:border-[#c7a35f]"
              >
                <MessageCircle className="h-4 w-4 text-[#8f6f32]" /> Chat on WhatsApp
              </a>
              <p className="flex items-center gap-3 rounded-xl border border-[#d8d2c4] p-3">
                <MapPin className="h-4 w-4 text-[#8f6f32]" /> Baner Road, Pune, Maharashtra
              </p>
            </div>

            <div className="mt-6 overflow-hidden rounded-2xl border border-[#d8d2c4]">
              <iframe
                title="Metropedia office location"
                src="https://maps.google.com/maps?q=Baner%20Pune&t=&z=13&ie=UTF8&iwloc=&output=embed"
                className="h-56 w-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          <form className="rounded-2xl bg-[#101826] p-6 text-white sm:p-8">
            <p className="text-lg">Investment Consultation Form</p>
            <div className="mt-5 grid gap-4">
              <input className="rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-sm placeholder:text-[#c6ccda]" placeholder="Name" />
              <input className="rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-sm placeholder:text-[#c6ccda]" placeholder="Phone" />
              <input type="email" className="rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-sm placeholder:text-[#c6ccda]" placeholder="Email" />
              <select className="rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-sm text-[#c6ccda]">
                <option className="text-black">Investment Budget</option>
                <option className="text-black">₹1 Cr - ₹5 Cr</option>
                <option className="text-black">₹5 Cr - ₹15 Cr</option>
                <option className="text-black">₹15 Cr+</option>
              </select>
              <select className="rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-sm text-[#c6ccda]">
                <option className="text-black">Property Interest</option>
                <option className="text-black">Pre-Leased Commercial</option>
                <option className="text-black">Corporate Leasing</option>
                <option className="text-black">Industrial/Warehouse</option>
                <option className="text-black">Commercial Land</option>
              </select>
              <button
                type="submit"
                className="mt-2 rounded-xl bg-[#c7a35f] px-5 py-3 font-semibold text-[#101826] transition hover:bg-[#d7b473]"
              >
                Book Investment Consultation
              </button>
            </div>
          </form>
        </div>
      </MotionSection>

      <footer className="bg-[#0d1320] px-5 py-14 text-white sm:px-10 lg:px-20">
        <div className="mx-auto grid max-w-7xl gap-8 sm:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <p className="text-2xl">Metropedia & Co</p>
            <p className="mt-3 max-w-sm text-sm text-[#c4cbda]">
              Commercial real estate consultancy for high-value investment and
              corporate leasing in Pune.
            </p>
            <div className="mt-5 flex flex-wrap gap-2 text-xs">
              <span className="rounded-full border border-white/20 px-3 py-1">⭐ 4.9 Google Rating</span>
              <span className="rounded-full border border-white/20 px-3 py-1">327+ Verified Reviews</span>
            </div>
          </div>
          <div>
            <p className="text-sm font-semibold tracking-[0.12em] text-[#f2ddb0]">About</p>
            <ul className="mt-3 space-y-2 text-sm text-[#c4cbda]">
              <li>Our Story</li>
              <li>Leadership</li>
              <li>Investor Relations</li>
            </ul>
          </div>
          <div>
            <p className="text-sm font-semibold tracking-[0.12em] text-[#f2ddb0]">Investment Services</p>
            <ul className="mt-3 space-y-2 text-sm text-[#c4cbda]">
              <li>Pre-Leased Assets</li>
              <li>Corporate Leasing</li>
              <li>NRI Advisory</li>
            </ul>
          </div>
          <div>
            <p className="text-sm font-semibold tracking-[0.12em] text-[#f2ddb0]">Contact</p>
            <ul className="mt-3 space-y-2 text-sm text-[#c4cbda]">
              <li>+91 98765 43210</li>
              <li>invest@metropedia.co</li>
              <li>Baner Road, Pune</li>
            </ul>
          </div>
        </div>
      </footer>

      <div className="fixed bottom-4 right-4 z-40 hidden md:block">
        <a
          href="#contact"
          className="inline-flex items-center gap-2 rounded-full bg-[#c7a35f] px-5 py-3 text-sm font-semibold text-[#101826] shadow-lg shadow-[#8f6f32]/30"
        >
          <BadgeCheck className="h-4 w-4" />
          Book Investment Consultation
        </a>
      </div>

      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#d8d2c4] bg-white/95 p-3 backdrop-blur md:hidden">
        <div className="mx-auto flex max-w-md gap-3">
          <a
            href="tel:+919876543210"
            className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#101826] px-4 py-3 text-sm font-semibold text-white"
          >
            <Phone className="h-4 w-4" />
            Call Now
          </a>
          <a
            href="https://wa.me/919876543210"
            target="_blank"
            rel="noreferrer"
            className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#c7a35f] px-4 py-3 text-sm font-semibold text-[#101826]"
          >
            <MessageCircle className="h-4 w-4" />
            WhatsApp
          </a>
        </div>
      </div>
    </main>
  );
}
