import { motion } from 'framer-motion';
import { Compass, Globe2, Handshake, Leaf, PackageCheck, ShieldCheck, Sprout } from 'lucide-react';
import PageHero from '../../components/PageHero/PageHero';
import SectionTitle from '../../components/SectionTitle/SectionTitle';
import Reveal from '../../components/Reveal/Reveal';
import Button from '../../components/Button/Button';
import { useSeo } from '../../hooks/useSeo';
import { fadeUp, imageReveal, stagger, viewportOnce } from '../../animations/variants';
import './About.css';

const approach = [
  {
    icon: Sprout,
    title: 'Trust and transparency',
    text: 'Open communication, clear commercial expectations and professional conduct are central to lasting trade partnerships.',
  },
  {
    icon: ShieldCheck,
    title: 'Quality and compliance',
    text: 'We value suitable product specifications, responsible supplier coordination and applicable regulatory requirements.',
  },
  {
    icon: PackageCheck,
    title: 'Responsible agricultural trade',
    text: 'We recognize the importance of sustainable farming, efficient resource use and responsible sourcing.',
  },
  {
    icon: Globe2,
    title: 'Long-term partnerships',
    text: 'We build enduring business relationships around shared objectives, dependable coordination and mutual growth.',
  },
];

const values = [
  { icon: Handshake, title: 'Trust', text: 'Open communication, clear expectations and professional conduct guide our business relationships.' },
  { icon: ShieldCheck, title: 'Compliance', text: 'We recognize the importance of documentation, applicable regulations and destination-market requirements.' },
  { icon: Leaf, title: 'Responsible trade', text: 'We support responsible farming practices and sustainable use of natural resources.' },
  { icon: Compass, title: 'Shared growth', text: 'We aim to create lasting value through dependable coordination and long-term partnerships.' },
];

export default function About() {
  useSeo({
    title: 'About Us',
    description:
      'Learn about SN Global Tech, an Indian supplier of export-ready fresh fruits, herbal extract powders, cereals and agricultural inputs sourced from sustainably managed farms.',
  });

  return (
    <>
      <PageHero
        eyebrow="About SN Global Tech"
        title="Connecting agricultural products with global markets."
        lead="SN GlobalTech is an international export-import company working across agricultural inputs, fresh fruits, herbal extracts, nutritional products, cereals and grains."
        image="/images/hero/corn-seedlings.webp"
        crumbs={[{ label: 'About Us' }]}
      />

      {/* Who we are */}
      <section className="section about-intro">
        <div className="container about-intro__inner">
          <Reveal className="about-intro__media" variants={imageReveal}>
            <img src="/images/hero/spices-flatlay.webp" alt="Bowls of natural spice and herbal powders" loading="lazy" decoding="async" />
          </Reveal>
          <div className="about-intro__content">
            <h2 className="eyebrow">Who we are</h2>
            <Reveal className="about-intro__text">
              <p>
                Established in 2019, SN GlobalTech began with a shared vision among four individuals, each bringing
                experience and knowledge from a different sector of international trade. With backgrounds in agricultural
                pesticides and fertilizers, fresh fruits, cereals and grains, and herbal extract powders and nutritional
                products, we came together with a common goal: to build a business that connects diverse agricultural
                sectors with global markets.
              </p>
              <p>
                We believe that every successful business begins with a clear understanding of its industry and the people
                it works with. The combined experience of our founding team gives us valuable insight into different
                markets, customer needs and the importance of building strong, lasting business relationships. By bringing
                our individual expertise together, we have created a foundation that allows us to explore new
                opportunities and grow across international markets.
              </p>
              <p>
                As we continue our journey, we remain focused on building genuine partnerships, expanding our global reach
                and contributing to the growth of the agricultural sector. We value the trust of our customers and
                suppliers and believe that long-term success comes from growing together, doing business responsibly and
                creating opportunities that make a meaningful difference.
              </p>
            </Reveal>
            <Reveal as="ul" className="about-intro__facts">
              <li>
                <strong>2019</strong>
                <span>Established</span>
              </li>
              <li>
                <strong>4</strong>
                <span>Founding partners</span>
              </li>
              <li>
                <strong>4</strong>
                <span>Product lines</span>
              </li>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Our approach */}
      <section className="section about-approach">
        <div className="container about-approach__inner">
          <SectionTitle
            eyebrow="Our approach"
            title="A professional approach to international trade."
            lead="Clear communication, commercial understanding and careful coordination support every business relationship."
          />
          <motion.ol
            className="about-approach__steps"
            variants={stagger(0.1)}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
          >
            {approach.map(({ icon: Icon, title, text }, i) => (
              <motion.li key={title} className="about-approach__step" variants={fadeUp}>
                <span className="about-approach__num">0{i + 1}</span>
                <span className="about-approach__icon">
                  <Icon size={22} aria-hidden="true" />
                </span>
                <div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </motion.li>
            ))}
          </motion.ol>
        </div>
      </section>

      {/* Mission / Vision */}
      <section className="section section--primary about-mv">
        <div className="container about-mv__grid">
          <Reveal className="about-mv__card">
            <span className="eyebrow">Vision</span>
            <h2>Organic Roots, Global Reach</h2>
            <p>
              To promote sustainable agriculture by connecting quality agricultural products with global markets and
              supporting the growth of organic farming and responsible natural resource use.
            </p>
          </Reveal>
          <Reveal className="about-mv__card" delay={0.1}>
            <span className="eyebrow">Mission</span>
            <h2>Nature&rsquo;s Purity, Delivered Worldwide</h2>
            <p>
              To deliver natural and agricultural products to international markets through responsible sourcing,
              trusted partnerships, and professional trade practices that support sustainable agricultural development.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Values */}
      <section className="section about-values">
        <div className="container">
          <SectionTitle eyebrow="Our values" title="What guides every shipment." align="center" />
          <motion.ul
            className="about-values__grid"
            variants={stagger(0.08)}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
          >
            {values.map(({ icon: Icon, title, text }) => (
              <motion.li key={title} className="about-values__item" variants={fadeUp}>
                <Icon size={24} aria-hidden="true" />
                <h3>{title}</h3>
                <p>{text}</p>
              </motion.li>
            ))}
          </motion.ul>
          <Reveal className="about-values__cta">
            <Button to="/products">Explore Our Products</Button>
            <Button to="/contact" variant="outline" icon={false}>
              Contact Us
            </Button>
          </Reveal>
        </div>
      </section>
    </>
  );
}
