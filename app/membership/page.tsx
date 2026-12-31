"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import {
  Check,
  ArrowRight,
  Clock,
  Users,
  Dumbbell,
  Award,
  MapPin,
  Phone,
} from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import CtaSection from "@/components/CtaSection";

type PageProps = {
  params: Promise<{ [key: string]: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

export default function Membership(_props: PageProps) {
  const monthToMonthPlan = {
    title: "Month-to-Month",
    price: "$74.99/mo",
    subtitle: "No Contract",
    bullets: [
      "Activation fee: $24.99",
      "Family add-on: $64.99/person",
      "Plus Washington State sales tax @ 10.41%",
    ],
  };

  const fiveMonthPlan = {
    title: "Monthly (6-Month Agreement)",
    price: "$64.99/mo",
    subtitle: "6-Month Commitment",
    bullets: [
      "No activation fee with 6-month agreement",
      "Family add-on: $54.99/person",
      "Plus Washington State sales tax @ 10.41%",
    ],
  };

  const termMemberships = [
    { label: "1 Day", price: "$20.00" },
    { label: "1 Year", price: "$599.00" },
  ];

  const termNotes = [
    "Annual renewal rate: $549.00",
    "Plus Washington State sales tax @ 10.41%",
  ];

  const policies = [
    {
      title: "Membership Pause Policy",
      content: [
        "Month-to-Month memberships can be paused for a maximum of two months and only once per membership.",
        "1-Year term memberships can be paused once per year for up to 2 months.",
        "Monthly memberships can be paused after the agreement term is complete.",
      ],
    },
    {
      title: "Cancellation Policy",
      content: [
        "Month-to-Month memberships must be cancelled at least 7 days prior to the billing date.",
        "Monthly memberships must be cancelled before the 20th of the current month.",
      ],
    },
  ];

  const galleryImages = [
    {
      src: "/images/gym-preacher-curl.jpg",
      alt: "Member performing preacher curls at Iron Works Gym",
      label: "Training in Action",
    },
    {
      src: "/images/equipment-atlantis-squat.jpg",
      alt: "Premium Atlantis squat rack equipment at Iron Works Gym",
      label: "Premium Equipment",
    },
    {
      src: "/images/gym-exterior-wide.jpg",
      alt: "Iron Works Gym exterior and building location",
      label: "Our Location",
    },
  ];

  const faqs = [
    {
      question: "What equipment do you have?",
      answer: "Iron Works features premium equipment from Atlantis, Hammer Strength, Life Fitness, and Cybex Equipment. We also have plate-loaded machines, cable stations, cardio equipment, TRX suspension systems, kettlebells, medicine balls, and dedicated stretching areas.",
    },
    {
      question: "Do you offer personal training?",
      answer: "Yes! We have 10+ certified personal trainers available. Each trainer brings unique expertise and certifications. Contact us to find the right trainer for your goals.",
    },
    {
      question: "What are your hours?",
      answer: "Monday-Friday: 5 AM - 9 PM, Saturday: 7 AM - 6 PM, Sunday: 10 AM - 4 PM. Trainers are available to train with you during all open hours.",
    },
  ];

  return (
    <div className="bg-zinc-950">
      {/* Hero Section */}
      <section className="relative py-24 px-4 sm:px-6 lg:px-8 overflow-hidden min-h-[70vh] flex items-center">
        <div className="absolute inset-0">
          <Image
            src="/images/acility-wide-shot.jpg"
            alt="Wide view of Iron Works Gym facility"
            fill
            priority
            className="object-cover object-center"
            sizes="100vw"
          />
        </div>
        <div className="absolute inset-0 bg-zinc-950/80" />
        <div className="absolute inset-0 bg-gradient-to-b from-yellow-500/20 via-transparent to-zinc-950" />
        <div className="relative z-10 max-w-4xl mx-auto text-center w-full">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-yellow-500 font-semibold uppercase tracking-[0.3em] mb-4">
              Since 1974
            </p>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6 px-4">
              Membership <span className="text-yellow-500">Plans</span>
            </h1>
            <p className="text-lg sm:text-xl md:text-2xl text-white font-semibold mb-4 px-4">
              "The Gym That's Not A Health Club"
            </p>
            <p className="text-base sm:text-lg md:text-xl text-zinc-400 max-w-2xl mx-auto px-4">
              Choose the plan that fits your goals and train at Bellevue's original hardcore gym.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Facility Gallery */}
      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4 px-4 leading-tight">
              Inside the <span className="text-yellow-500">Gym</span>
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-zinc-400 max-w-3xl mx-auto px-4 leading-relaxed">
              Tour the spaces that make Iron Works Gym a Bellevue staple&mdash;from dumbbell rows to the suspension zone.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {galleryImages.map((image, index) => (
              <motion.div
                key={image.src}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-yellow-500/20 bg-zinc-900">
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    className="object-cover transition-transform duration-500 hover:scale-105"
                    sizes="(min-width: 1280px) 25vw, (min-width: 768px) 45vw, 90vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/80 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <p className="text-sm font-semibold text-yellow-400 tracking-wide uppercase">
                      {image.label}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Plans */}
      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
            {/* Month-to-Month Plan */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-zinc-900 border border-yellow-500/30 rounded-2xl p-6 sm:p-8 shadow-xl shadow-yellow-500/10 flex flex-col"
            >
              <p className="text-xs uppercase tracking-[0.3em] text-yellow-400 mb-3">
                {monthToMonthPlan.subtitle}
              </p>
              <h3 className="text-2xl sm:text-3xl font-bold text-white mb-2">{monthToMonthPlan.title}</h3>
              <p className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-yellow-400 mb-6">{monthToMonthPlan.price}</p>
              <ul className="space-y-4 mb-6 flex-grow">
                {monthToMonthPlan.bullets.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm sm:text-base text-zinc-300 leading-relaxed">
                    <Check className="h-5 w-5 text-yellow-500 flex-shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <a
                href="https://guru.gyminsight.com/join/sxmkOyeKqKn9xy8"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-auto inline-flex items-center justify-center px-6 py-3 bg-yellow-500 text-zinc-950 font-semibold rounded-lg hover:bg-yellow-400 transition-all duration-300 hover:shadow-lg hover:shadow-yellow-500/25 text-base min-h-[44px]"
              >
                Join Now
                <ArrowRight className="ml-2 h-5 w-5" />
              </a>
            </motion.div>

            {/* 5-Month Agreement Plan */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="bg-zinc-900 border border-yellow-500/30 rounded-2xl p-6 sm:p-8 shadow-xl shadow-yellow-500/10 flex flex-col"
            >
              <p className="text-xs uppercase tracking-[0.3em] text-yellow-400 mb-3">
                {fiveMonthPlan.subtitle}
              </p>
              <h3 className="text-2xl sm:text-3xl font-bold text-white mb-2">{fiveMonthPlan.title}</h3>
              <p className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-yellow-400 mb-6">{fiveMonthPlan.price}</p>
              <ul className="space-y-4 mb-6 flex-grow">
                {fiveMonthPlan.bullets.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm sm:text-base text-zinc-300 leading-relaxed">
                    <Check className="h-5 w-5 text-yellow-500 flex-shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <a
                href="https://guru.gyminsight.com/join/sxmkOyeKqKn9xy8"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-auto inline-flex items-center justify-center px-6 py-3 bg-yellow-500 text-zinc-950 font-semibold rounded-lg hover:bg-yellow-400 transition-all duration-300 hover:shadow-lg hover:shadow-yellow-500/25 text-base min-h-[44px]"
              >
                Join Now
                <ArrowRight className="ml-2 h-5 w-5" />
              </a>
            </motion.div>

            {/* Term Memberships */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-zinc-900 border border-yellow-500/30 rounded-2xl p-6 sm:p-8 shadow-xl shadow-yellow-500/10 flex flex-col"
            >
              <p className="text-xs uppercase tracking-[0.3em] text-yellow-400 mb-3">
                Term Memberships
              </p>
              <h3 className="text-2xl sm:text-3xl font-bold text-white mb-6">Day & Annual</h3>
              <ul className="divide-y divide-yellow-500/10 flex-grow">
                {termMemberships.map((term) => (
                  <li key={term.label} className="flex items-center justify-between py-4 min-h-[44px]">
                    <span className="text-base sm:text-lg text-zinc-300 font-medium">{term.label}</span>
                    <span className="text-xl sm:text-2xl font-bold text-yellow-400">{term.price}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-6 mb-6 space-y-2 text-sm text-yellow-400">
                {termNotes.map((note) => (
                  <p key={note}>{note}</p>
                ))}
              </div>
              <a
                href="https://guru.gyminsight.com/join/sxmkOyeKqKn9xy8"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-auto inline-flex items-center justify-center px-6 py-3 bg-yellow-500 text-zinc-950 font-semibold rounded-lg hover:bg-yellow-400 transition-all duration-300 hover:shadow-lg hover:shadow-yellow-500/25 text-base min-h-[44px]"
              >
                Join Now
                <ArrowRight className="ml-2 h-5 w-5" />
              </a>
            </motion.div>
          </div>

          {/* Purchase Note */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mt-12 max-w-4xl mx-auto"
          >
            <div className="bg-zinc-900/50 border border-yellow-500/30 rounded-xl p-6 text-center space-y-6">
              <p className="text-zinc-300 text-sm sm:text-base leading-relaxed">
                <span className="text-yellow-400 font-semibold">Note:</span> Day pass is available for purchase in-club only.
              </p>
              <Link
                href="https://guru.gyminsight.com/join/sxmkOyeKqKn9xy8"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-8 py-4 bg-yellow-500 text-zinc-950 font-semibold rounded-lg hover:bg-yellow-400 transition-all duration-300 hover:shadow-lg hover:shadow-yellow-500/25 text-base min-h-[44px]"
              >
                Sign Up Online
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-zinc-900/40">
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4 px-4 leading-tight">
              Frequently Asked <span className="text-yellow-500">Questions</span>
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-zinc-400 max-w-2xl mx-auto px-4 leading-relaxed">
              Everything you need to know about Iron Works Gym memberships.
            </p>
          </motion.div>

          <Accordion type="single" collapsible className="w-full space-y-4">
            {faqs.map((faq, index) => (
              <motion.div
                key={faq.question}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <AccordionItem
                  value={`item-${index}`}
                  className="bg-zinc-950 border border-yellow-500/20 rounded-lg px-4 sm:px-6"
                >
                  <AccordionTrigger className="text-left hover:no-underline min-h-[44px] py-4">
                    <span className="text-base sm:text-lg font-semibold text-white">
                      {faq.question}
                    </span>
                  </AccordionTrigger>
                  <AccordionContent className="text-zinc-300 leading-relaxed pt-2 pb-4 text-sm sm:text-base">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              </motion.div>
            ))}
          </Accordion>
        </div>
      </section>

      {/* Additional Info */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-zinc-900/50">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4 px-4 leading-tight">
              What's <span className="text-yellow-500">Included</span>
            </h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-zinc-950 border border-yellow-500/20 rounded-lg p-5 sm:p-6 text-center hover:border-yellow-500/40 transition-colors duration-300">
              <Dumbbell className="h-12 w-12 text-yellow-500 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Premium Equipment</h3>
              <p className="text-zinc-400 text-sm sm:text-base leading-relaxed">
                Featuring Atlantis, Hammer Strength, Life Fitness, and Cybex Equipment
              </p>
            </div>
            <div className="bg-zinc-950 border border-yellow-500/20 rounded-lg p-5 sm:p-6 text-center hover:border-yellow-500/40 transition-colors duration-300">
              <Users className="h-12 w-12 text-yellow-500 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Expert Community</h3>
              <p className="text-zinc-400 text-sm sm:text-base leading-relaxed">
                Train alongside dedicated athletes and fitness enthusiasts
              </p>
            </div>
            <div className="bg-zinc-950 border border-yellow-500/20 rounded-lg p-5 sm:p-6 text-center hover:border-yellow-500/40 transition-colors duration-300">
              <Award className="h-12 w-12 text-yellow-500 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Proven Results</h3>
              <p className="text-zinc-400 text-sm sm:text-base leading-relaxed">
                Join thousands who have achieved their fitness goals
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Policies Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4 px-4 leading-tight">
              Membership <span className="text-yellow-500">Policies</span>
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-zinc-400 max-w-2xl mx-auto px-4 leading-relaxed">
              Important information about your membership and gym policies.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {policies.map((policy, index) => (
              <motion.div
                key={policy.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-zinc-900 border border-yellow-500/20 rounded-lg p-6"
              >
                <h3 className="text-xl sm:text-2xl font-semibold mb-4 text-yellow-500">{policy.title}</h3>
                <ul className="space-y-3">
                  {policy.content.map((item, idx) => (
                    <li key={idx} className="flex items-start">
                      <Clock className="h-5 w-5 text-yellow-500/50 mr-3 flex-shrink-0 mt-0.5" />
                      <span className="text-zinc-300 text-sm sm:text-base leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <CtaSection />
    </div>
  );
}

