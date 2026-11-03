import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, BadgeCheck, Briefcase, Globe2, Handshake, MapPin, Presentation, ShieldCheck, Sprout, Truck, Users } from 'lucide-react';
import Button from '../../components/Button/Button';
import SectionTitle from '../../components/SectionTitle/SectionTitle';
import Reveal from '../../components/Reveal/Reveal';
import { categories } from '../../data/categories';
import { siteConfig } from '../../data/siteConfig';
import { useSeo } from '../../hooks/useSeo';
import { EASE, fadeUp, imageReveal, stagger, viewportOnce } from '../../animations/variants';
import './Home.css';

/* Company values from the supplied business details. */
const strengths = [
  { icon: Handshake, label: 'Trust and transparency' },
  { icon: ShieldCheck, label: 'Quality and compliance' },
  { icon: Sprout, label: 'Responsible agricultural trade' },
  { icon: BadgeCheck, label: 'Long-term partnerships' },
];

const reasons = [
  {
    icon: ShieldCheck,
    title: 'Extensive Trade Experience',
    text: 'Our management team brings more than 15 years of experience in international trade and cross-border business operations.',
  },
  {
    icon: Truck,
    title: 'International Market Exposure',
    text: 'Our team has gained business exposure across more than 70 countries and a broad range of international markets.',
  },
  {
    icon: Handshake,
    title: 'Diverse Agricultural Portfolio',
    text: 'Our portfolio spans agricultural inputs, fresh fruits, herbal extracts, nutritional products, cereals and grains.',
  },
  {
    icon: Users,
    title: 'Professional Trade Approach',
    text: 'We value clear communication, careful coordination and attention to the requirements of international transactions.',
  },
];

function Hero() {
  const reduce = useReducedMotion();
  return (
    <section className="hero">
      <div className="hero__bg" aria-hidden="true">
        <img src="/images/hero/hero-field.webp" alt="" loading="eager" decoding="async" />
      </div>
      <span className="blob hero__blob-a" aria-hidden="true" />
      <span className="blob hero__blob-b" aria-hidden="true" />

      <div className="container container--wide hero__inner">
        <motion.div
          className="hero__content"
          variants={stagger(0.1, 0.15)}
          initial={reduce ? false : 'hidden'}
          animate="visible"
        >
          <motion.span className="hero__tag" variants={fadeUp}>
            <span>Quality</span>
            <i aria-hidden="true">•</i>
            <span>Reliability</span>
            <i aria-hidden="true">•</i>
            <span>International Trade</span>
          </motion.span>
          <motion.h1 className="hero__title" variants={fadeUp}>
            Growing Quality.
            <br />
            <span className="hero__title-accent">Delivering Trust.</span>
          </motion.h1>
          <motion.p className="hero__lead" variants={fadeUp}>
            SN GlobalTech connects agricultural producers, quality products and global markets through agricultural
            inputs, fresh fruits, herbal extracts, nutritional products, cereals and grains.
          </motion.p>
          <motion.div className="hero__actions" variants={fadeUp}>
            <Button to="/products" size="lg">
              Explore Products
            </Button>
            <Button to="/contact" variant="outline-light" size="lg" icon={false}>
              Contact Us
            </Button>
          </motion.div>
        </motion.div>

        <motion.div
          className="hero__visual"
          initial={reduce ? false : { opacity: 0, y: 30, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.9, ease: EASE, delay: 0.3 }}
          aria-hidden="true"
        >
          <div className="hero__card">
            <img src="/images/site/fruit-assortment.webp" alt="" loading="eager" decoding="async" />
            <span className="hero__card-chip">{siteConfig.tagline}</span>
          </div>
          <div className="hero__card hero__card--small">
            <img src="/images/site/herbal-bowls.webp" alt="" loading="lazy" decoding="async" />
            <span className="hero__card-label">Herbal Extract Powders</span>
          </div>
        </motion.div>
      </div>

      <div className="hero__strip">
        <div className="container container--wide">
          <ul className="hero__strengths">
            {strengths.map(({ icon: Icon, label }) => (
              <li key={label}>
                <Icon size={18} aria-hidden="true" />
                <span>{label}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function AboutPreview() {
  return (
    <section className="section about-preview">
      <div className="container about-preview__inner">
        <div className="about-preview__content">
          <Reveal>
            <span className="eyebrow">Company Introduction</span>
            <h2 className="about-preview__title">Introduction</h2>
            <div className="about-preview__copy">
              <p>
                We are SN GlobalTech, an international export-import company committed to connecting agricultural
                producers, quality products, and global markets. Our business spans agricultural inputs, including
                pesticides and fertilizers, alongside fresh fruits, herbal extract powders and nutritional products,
                cereals and grains.
              </p>
              <p>
                We believe agriculture is more than a source of food and raw materials; it is the foundation of a
                sustainable future. Through our focus on responsible agricultural trade, support for organic farming,
                and the promotion of nature-derived agricultural products, we aim to contribute to a more sustainable
                agricultural ecosystem while meeting the evolving needs of international markets.
              </p>
              <p>
                By bringing together diverse agricultural products and global trade opportunities, we work to establish
                meaningful connections between suppliers and buyers across borders. Our goal is to make quality
                agricultural products accessible to international markets, encourage responsible farming practices,
                and build lasting partnerships that create value for businesses, farming communities and future
                generations.
              </p>
              <p>
                At SN GlobalTech, we bring agriculture closer to the world, connecting its roots with global
                opportunities.
              </p>
            </div>
          </Reveal>
          <Reveal>
            <Button to="/about" variant="outline">
              Know More About Us
            </Button>
          </Reveal>
        </div>
        <Reveal className="about-preview__media" variants={imageReveal}>
          <img
            src="/images/provided/categories/agricultural-inputs.jpeg"
            alt="Hands protecting a young seedling in a farm field"
            loading="lazy"
            decoding="async"
          />
        </Reveal>
      </div>
    </section>
  );
}

function CategoryCard({ category, size = 'large', index }) {
  return (
    <Reveal
      as="article"
      className={`category-card category-card--${size}`}
      delay={index * 0.08}
      style={{ '--cat-accent': category.accent }}
    >
      <Link to={`/products?category=${category.key}`} className="category-card__link">
        <div className="category-card__media">
          <img src={category.cover} alt="" loading="lazy" decoding="async" />
        </div>
        {size === 'large' && (
          <div className="category-card__figure" aria-hidden="true">
            <img src={category.image} alt="" loading="lazy" decoding="async" />
          </div>
        )}
        <div className="category-card__body">
          <span className="category-card__tagline">{category.tagline}</span>
          <h3 className="category-card__title">{category.label}</h3>
          <p className="category-card__desc">{category.description}</p>
          <span className="category-card__cta">
            Explore Products <ArrowRight size={18} aria-hidden="true" />
          </span>
        </div>
      </Link>
    </Reveal>
  );
}

function Categories() {
  const [fruits, pesticides, herbal, grains] = categories;
  return (
    <section className="section section--surface categories">
      <div className="container">
        <SectionTitle
          eyebrow="What we supply"
          title="Four product lines, one supply partner."
          lead="We connect agricultural products with international markets through responsible trade and lasting business relationships."
          align="center"
        />
        <div className="categories__grid">
          <CategoryCard category={fruits} index={0} />
          <CategoryCard category={pesticides} index={1} />
          <CategoryCard category={herbal} size="small" index={2} />
          <CategoryCard category={grains} size="small" index={3} />
        </div>
      </div>
    </section>
  );
}

function GlobalExperience() {
  const statistics = [
    { value: '15+', label: 'Years of Trade Experience', icon: Briefcase },
    { value: '70+', label: 'Countries of Market Exposure', icon: Globe2 },
    { value: '20', label: 'Countries Visited for Business', icon: MapPin },
    { value: '25+', label: 'Trade Exhibitions and B2B Forums', icon: Presentation },
  ];

  return (
    <section className="section global-experience">
      <div className="container">
        <Reveal className="global-experience__intro">
          <span className="eyebrow">Global Reach</span>
          <h2>Our Global Experience</h2>
          <p>
            Our international exposure reflects years of engagement with global business environments and industry
            networks. Through business visits and participation in trade exhibitions and B2B forums, we have gained
            valuable insights into international markets and commercial opportunities.
          </p>
        </Reveal>
        <motion.ul
          className="global-experience__stats"
          variants={stagger(0.08)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          {statistics.map(({ value, label, icon: Icon }) => (
            <motion.li key={label} className="global-experience__stat" variants={fadeUp}>
              <div className="global-experience__stat-top">
                <strong>{value}</strong>
                <span className="global-experience__stat-icon">
                  <Icon size={20} aria-hidden="true" />
                </span>
              </div>
              <span className="global-experience__stat-label">{label}</span>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}

function WhyChoose() {
  return (
    <section className="section section--alt why">
      <div className="container">
        <SectionTitle
          eyebrow="Why SN Global Tech"
          title="Built on quality, reliability and commitment."
          align="center"
        />
        <motion.ul
          className="why__grid"
          variants={stagger(0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '0px 0px -80px 0px' }}
        >
          {reasons.map(({ icon: Icon, title, text }) => (
            <motion.li key={title} className="why__item" variants={fadeUp}>
              <span className="why__icon">
                <Icon size={24} aria-hidden="true" />
              </span>
              <h3>{title}</h3>
              <p>{text}</p>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}

function QualitySection() {
  return (
    <section className="section section--primary quality">
      <div className="container quality__inner">
        <div className="quality__content">
          <SectionTitle
            eyebrow="Our approach"
            title="Responsible trade. Lasting partnerships."
            lead="We emphasize clear communication, commercial understanding, careful coordination and awareness of export-import requirements."
          />
          <Reveal as="ul" className="quality__list">
            {strengths.map(({ icon: Icon, label }) => (
              <li key={label}>
                <Icon size={20} aria-hidden="true" />
                <span>{label}</span>
              </li>
            ))}
          </Reveal>
        </div>
        <Reveal className="quality__media" variants={imageReveal}>
          <img src="/images/site/wheat-field.webp" alt="Harvested wheat and cereal grains" loading="lazy" decoding="async" />
          <img className="quality__media-float" src="/images/site/grape-vine.webp" alt="" aria-hidden="true" loading="lazy" decoding="async" />
        </Reveal>
      </div>
    </section>
  );
}

function CtaBand() {
  return (
    <section className="section cta-band">
      <div className="container">
        <Reveal className="cta-band__card">
          <span className="blob cta-band__blob" aria-hidden="true" />
          <div className="cta-band__content">
            <span className="eyebrow">Let&rsquo;s work together</span>
            <h2>Looking for the right agricultural products?</h2>
            <p>
              Tell us about your crop, market and packaging needs. Our export team will recommend the right products and
              formats.
            </p>
          </div>
          <Button to="/contact" variant="secondary" size="lg">
            Talk to Our Team
          </Button>
        </Reveal>
      </div>
    </section>
  );
}

export default function Home() {
  useSeo({
    title: 'Fresh Fruits, Herbal Extracts & Agricultural Inputs from India',
    description: siteConfig.description,
  });

  return (
    <>
      <Hero />
      <AboutPreview />
      <Categories />
      <GlobalExperience />
      <WhyChoose />
      <QualitySection />
      <CtaBand />
    </>
  );
}
