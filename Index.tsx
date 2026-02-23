import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, UserCheck, Award, LineChart } from "lucide-react";
import { Button } from "@/components/ui/button";
import Layout from "@/components/layout/Layout";
import { services } from "@/data/services";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.5, ease: "easeOut" as const },
  }),
};

const whyChooseUs = [
  {
    icon: UserCheck,
    title: "Personalized Attention",
    description:
      "Work directly with a licensed CPA who understands your unique financial situation. Every client receives personalized attention and strategic guidance rather than one-size-fits-all services.",
  },
  {
    icon: Award,
    title: "Expertise",
    description:
      "Specialized knowledge in real estate, small business, and tax strategy — backed by years of experience. We stay current with evolving tax laws and regulations to provide you with the most effective strategies.",
  },
  {
    icon: LineChart,
    title: "Proactive & Strategic Planning",
    description:
      "We do more than taxes; we provide financial analysis, forecasting, and strategic advice to help your business grow.",
  },
];

const Index = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="relative overflow-hidden bg-primary py-20 md:py-32">
        <div className="absolute inset-0 bg-[var(--hero-gradient)] opacity-100" />
        <div className="container relative z-10 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="mx-auto max-w-3xl font-serif text-3xl font-bold leading-tight text-primary-foreground md:text-5xl lg:text-6xl"
          >
            Expert Financial Services for Small Businesses and Professionals
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mx-auto mt-6 max-w-2xl text-lg text-primary-foreground/85 md:text-xl"
          >
            Outsourced accounting, advisory, and strategic tax planning – personalized for your success.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center"
          >
            <Button asChild variant="hero" size="lg">
              <Link to="/services">View Our Services</Link>
            </Button>
            <Button asChild variant="hero" size="lg">
              <a href="tel:+19195551234">Schedule a Consultation</a>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Intro */}
      <section className="py-16 md:py-24">
        <div className="container max-w-3xl text-center">
          <motion.h2
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            custom={0}
            className="font-serif text-3xl font-bold text-foreground md:text-4xl"
          >
            Your Trusted Financial Partner
          </motion.h2>
          <motion.p
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            custom={1}
            className="mt-6 text-lg leading-relaxed text-muted-foreground"
          >
            Kevin Maurer CPA, PLLC provides personalized, proactive financial guidance to businesses and individuals. With deep expertise in tax strategy, business and real estate advisory, we help you make smarter financial decisions.
          </motion.p>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-muted py-16 md:py-24">
        <div className="container">
          <motion.h2
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            custom={0}
            className="text-center font-serif text-3xl font-bold text-foreground md:text-4xl"
          >
            Why Choose Us
          </motion.h2>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {whyChooseUs.map((item, i) => (
              <motion.div
                key={item.title}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                custom={i + 1}
                className="rounded-lg bg-card p-8 shadow-sm border border-border"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-secondary/10">
                  <item.icon className="h-6 w-6 text-secondary" />
                </div>
                <h3 className="font-serif text-xl font-semibold text-foreground">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-16 md:py-24">
        <div className="container">
          <motion.h2
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            custom={0}
            className="text-center font-serif text-3xl font-bold text-foreground md:text-4xl"
          >
            Our Services
          </motion.h2>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, i) => (
              <motion.div
                key={service.title}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                custom={i + 1}
                className="group rounded-lg border border-border bg-card p-6 transition-shadow hover:shadow-md"
              >
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-md bg-primary">
                  <service.icon className="h-5 w-5 text-primary-foreground" />
                </div>
                <h3 className="font-serif text-lg font-semibold text-foreground">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  {service.description}
                </p>
              </motion.div>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Button asChild variant="default" size="lg">
              <Link to="/services">
                View All Services <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-primary py-16 md:py-20">
        <div className="container text-center">
          <h2 className="font-serif text-3xl font-bold text-primary-foreground md:text-4xl">
            Ready to Take Control of Your Finances?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-primary-foreground/80">
            Let's discuss how we can help you achieve your financial goals. Schedule a free consultation today.
          </p>
          <div className="mt-8">
            <Button asChild variant="hero" size="lg">
              <a href="tel:+19195551234">Schedule a Consultation</a>
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
