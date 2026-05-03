import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  Truck,
  ShieldCheck,
  Sparkles,
  RefreshCcw,
  Headphones,
  PackageCheck,
} from "lucide-react";

// ── Service items — customize these for your store ───────────────────────────
const services = [
  {
    icon: PackageCheck,
    title: "Premium Manufacturing",
    description:
      "Every garment is crafted with precision-grade machinery and undergoes strict quality control before leaving our facility.",
  },
  {
    icon: ShieldCheck,
    title: "Quality Assurance",
    description:
      "We enforce multi-stage quality checks — from raw material inspection to final finishing — ensuring international standards on every piece.",
  },
  {
    icon: Truck,
    title: "Timely Delivery",
    description:
      "Reliable, on-schedule delivery for both small consignments and large-volume orders. Our logistics network covers all major regions.",
  },
  {
    icon: Sparkles,
    title: "Custom Branding",
    description:
      "Private label manufacturing available. We support custom tags, labels, packaging, and branding for your business.",
  },
  {
    icon: RefreshCcw,
    title: "Flexible Order Volumes",
    description:
      "Whether you're a boutique or a large retailer, we scale to meet your requirements with no compromise on quality.",
  },
  {
    icon: Headphones,
    title: "Dedicated Support",
    description:
      "Our account team is available at every stage — from initial inquiry to post-delivery follow-up — ensuring a seamless experience.",
  },
];

const OurServices = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />

      {/* ── Hero ──────────────────────────────────────────────────────────── */}
      <section className="pt-32 pb-16 px-5 sm:px-8 bg-[#f7eac3] force-light">
        <div className="max-w-4xl mx-auto text-center">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="text-[10px] tracking-[0.4em] uppercase text-muted-foreground font-semibold mb-4"
          >
            What We Offer
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="font-display font-bold text-foreground mb-4"
          >
            Our Services
          </motion.h1>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="h-[2px] bg-[hsl(38,60%,50%)] w-14 mx-auto mb-6"
          />
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="text-muted-foreground text-base max-w-2xl mx-auto leading-relaxed"
          >
            From manufacturing to delivery, we offer end-to-end solutions
            designed to help your fashion brand thrive. Discover how we can
            support your business.
          </motion.p>
        </div>
      </section>

      {/* ── Service Cards ─────────────────────────────────────────────────── */}
      <section
        ref={ref}
        className="py-16 sm:py-20 px-5 sm:px-8 bg-background flex-1"
      >
        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, i) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{
                  duration: 0.6,
                  delay: i * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="corporate-card rounded-lg p-6 sm:p-8 flex flex-col gap-4"
              >
                <div className="w-11 h-11 rounded-md bg-[hsl(38,60%,50%)]/10 flex items-center justify-center flex-shrink-0">
                  <Icon size={20} className="text-[hsl(38,60%,50%)]" />
                </div>
                <div>
                  <h3 className="font-heading font-semibold text-base text-foreground mb-2">
                    {service.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default OurServices;
