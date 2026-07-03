import { useState } from 'react';
import {
  ArrowRight,
  BadgeCheck,
  BarChart3,
  Bot,
  BriefcaseBusiness,
  CheckCircle2,
  ChevronDown,
  ClipboardCheck,
  Code2,
  FileCheck2,
  Landmark,
  Menu,
  MessageCircle,
  Network,
  Phone,
  ShieldCheck,
  Sparkles,
  Star,
  Workflow,
  Wrench,
  UsersRound,
} from 'lucide-react';

const services = [
  {
    icon: Landmark,
    title: 'Business Registration',
    text: 'Company, LLP, partnership, GST, and startup registrations handled with clear guidance.',
  },
  {
    icon: BarChart3,
    title: 'Accounting & Taxation',
    text: 'Bookkeeping, GST returns, income tax, TDS, payroll, and monthly finance reporting.',
  },
  {
    icon: ShieldCheck,
    title: 'Legal & Compliance',
    text: 'ROC filings, agreements, notices, annual compliance, and governance support.',
  },
  {
    icon: BriefcaseBusiness,
    title: 'Advisory Services',
    text: 'Practical business, finance, and compliance advisory for founders and growing teams.',
  },
];

const technologyServices = [
  {
    icon: Code2,
    title: 'Website Creation',
    text: 'Modern business websites, landing pages, service pages, and conversion-focused web experiences.',
  },
  {
    icon: Bot,
    title: 'AI Integration',
    text: 'AI chat, workflow intelligence, document automation, and practical AI features inside your tools.',
  },
  {
    icon: BriefcaseBusiness,
    title: 'Application Development',
    text: 'Custom web apps, internal tools, dashboards, portals, and scalable product development.',
  },
  {
    icon: Workflow,
    title: 'Automation',
    text: 'Automate repeated business operations, notifications, data entry, reports, and approval flows.',
  },
  {
    icon: Wrench,
    title: 'Existing App Support',
    text: 'Maintain, improve, debug, redesign, and extend applications that are already live.',
  },
  {
    icon: Network,
    title: 'Technology Architecture',
    text: 'Plan the right stack, database, integrations, hosting, security, and growth-ready system design.',
  },
];

const process = [
  'Share your requirement',
  'Get a clear checklist',
  'Approve expert-prepared filings',
  'Track completion and support',
];

const faqs = [
  {
    question: 'Can sacrro support registrations and recurring compliance?',
    answer:
      'Yes. sacrro can support one-time business registrations as well as recurring accounting, tax, ROC, GST, and legal compliance requirements.',
  },
  {
    question: 'Do I need to visit the office for documentation?',
    answer:
      'Most document collection and review can be handled remotely. If a service needs physical paperwork or signatures, the consultant will share the exact next step.',
  },
  {
    question: 'How quickly can a consultant call me back?',
    answer:
      'After you submit an enquiry, the team can review your requirement and connect you with the right consultant for the service you selected.',
  },
  {
    question: 'Can I get accounting, GST, and legal support together?',
    answer:
      'Yes. The page is set up to present sacrro as a single service partner across accounting, GST, registration, legal compliance, and advisory work.',
  },
  {
    question: 'Does sacrro provide website and application development?',
    answer:
      'Yes. sacrro can support website creation, AI integration, custom application development, automation, existing application support, and technology architecture.',
  },
];

const whatsappLink =
  'https://wa.me/917717764690?text=Hi%20sacrro%2C%20I%20want%20to%20know%20more%20about%20your%20business%20services.';

function App() {
  const [openFaqIndex, setOpenFaqIndex] = useState(0);

  return (
    <div className="site-shell">
      <header className="topbar">
        <div className="container topbar-inner">
          <p>
            sacrro helps businesses simplify registration, taxation, compliance,
            and technology.
          </p>
          <a href="tel:+917717764690">
            <Phone size={15} />
            +91 77177 64690
          </a>
        </div>
      </header>

      <nav className="navbar">
        <div className="container nav-inner">
          <a className="brand" href="#home" aria-label="sacrro home">
            <span className="brand-mark">S</span>
            <span>sacrro</span>
          </a>
          <div className="nav-links" aria-label="Primary navigation">
            <a href="#services">Services</a>
            <a href="#technology">Technology</a>
            <a href="#why-us">About</a>
            <a href="#process">Process</a>
            <a href="#faq">FAQ</a>
          </div>
          <a className="nav-cta" href="#consultation">
            Book Consultation
          </a>
          <button className="menu-btn" aria-label="Open menu">
            <Menu size={24} />
          </button>
        </div>
      </nav>

      <main>
        <section className="hero" id="home">
          <div className="container hero-grid">
            <div className="hero-copy">
              <div className="eyebrow">
                <Sparkles size={17} />
                Business services made simple
              </div>
              <h1>Your trusted partner for business compliance.</h1>
              <p>
                sacrro brings registration, accounting, taxation, and legal
                compliance into one professional service experience for founders,
                SMEs, and growing businesses.
              </p>
              <div className="hero-actions">
                <a className="primary-btn" href="#consultation">
                  Start with sacrro
                  <ArrowRight size={18} />
                </a>
                <a className="secondary-btn" href="#services">
                  View services
                </a>
              </div>
              <div className="trust-row">
                <span>
                  <CheckCircle2 size={18} />
                  Expert led
                </span>
                <span>
                  <CheckCircle2 size={18} />
                  Transparent process
                </span>
                <span>
                  <CheckCircle2 size={18} />
                  End-to-end support
                </span>
              </div>
            </div>

            <div className="hero-card" id="consultation" aria-label="sacrro contact options">
              <div className="card-header">
                <div>
                  <span className="status-dot" />
                  sacrro desk
                </div>
                <BadgeCheck size={22} />
              </div>
              <h2>Connect directly with sacrro</h2>
              <p className="contact-card-copy">
                No form required. Call or message the sacrro team for business
                registration, accounting, tax, legal compliance, web services,
                automation, AI integration, and advisory support.
              </p>
              <div className="contact-actions">
                <a className="contact-action primary-contact" href={whatsappLink}>
                  <MessageCircle size={19} />
                  WhatsApp us
                </a>
                <a className="contact-action" href="tel:+917717764690">
                  <Phone size={19} />
                  Call +91 77177 64690
                </a>
              </div>
              <div className="contact-highlights">
                <span>Business registration</span>
                <span>Website creation</span>
                <span>AI integration</span>
                <span>GST & accounting</span>
                <span>Legal compliance</span>
              </div>
            </div>
          </div>
        </section>

        <section className="stats">
          <div className="container stats-grid">
            <div>
              <strong>360°</strong>
              <span>Business support</span>
            </div>
            <div>
              <strong>10+</strong>
              <span>Business & tech services</span>
            </div>
            <div>
              <strong>1:1</strong>
              <span>Expert consultation</span>
            </div>
            <div>
              <strong>On-time</strong>
              <span>Compliance focus</span>
            </div>
          </div>
        </section>

        <section className="section" id="services">
          <div className="container">
            <div className="section-heading">
              <span>What sacrro Does</span>
              <h2>One place for registrations, tax, legal, and advisory work.</h2>
              <p>
                Built for businesses that need dependable professional support
                without confusing paperwork or scattered vendors.
              </p>
            </div>
            <div className="service-grid">
              {services.map(({ icon: Icon, title, text }) => (
                <article className="service-card" key={title}>
                  <div className="service-icon">
                    <Icon size={26} />
                  </div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                  <a href="#consultation">
                    Learn more
                    <ArrowRight size={16} />
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section technology-section" id="technology">
          <div className="container">
            <div className="section-heading">
              <span>Web & Technology Services</span>
              <h2>Build, automate, and scale your digital business systems.</h2>
              <p>
                Along with compliance and advisory support, sacrro helps teams
                create websites, integrate AI, develop applications, automate
                workflows, support existing products, and architect technology.
              </p>
            </div>
            <div className="technology-grid">
              {technologyServices.map(({ icon: Icon, title, text }) => (
                <article className="technology-card" key={title}>
                  <div className="service-icon">
                    <Icon size={26} />
                  </div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                  <a href={whatsappLink}>
                    Discuss this service
                    <ArrowRight size={16} />
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section split-section" id="why-us">
          <div className="container split-grid">
            <div>
              <span className="section-kicker">About sacrro</span>
              <h2>Professional clarity for every stage of your business and technology.</h2>
              <p>
                sacrro is positioned as a reliable services partner for business
                owners who want compliance, accounting, legal, and technology
                needs handled with structure and accountability.
              </p>
              <div className="feature-list">
                <div>
                  <FileCheck2 />
                  <span>Requirement review before documentation starts</span>
                </div>
                <div>
                  <UsersRound />
                  <span>Dedicated consultant-style communication</span>
                </div>
                <div>
                  <ClipboardCheck />
                  <span>Organized workflows for filings and follow-ups</span>
                </div>
              </div>
            </div>
            <div className="why-card">
              <div className="why-card-top">
                <Star size={34} />
                <span>sacrro advantage</span>
              </div>
              <h3>A cleaner way to manage business obligations.</h3>
              <p>
                Replace scattered follow-ups with a single professional team that
                understands your business context and keeps next steps clear.
              </p>
            </div>
          </div>
        </section>

        <section className="section process-section" id="process">
          <div className="container">
            <div className="section-heading">
              <span>How It Works</span>
              <h2>A simple service flow from enquiry to completion.</h2>
            </div>
            <div className="process-grid">
              {process.map((item, index) => (
                <div className="process-card" key={item}>
                  <strong>{String(index + 1).padStart(2, '0')}</strong>
                  <p>{item}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="testimonial-band">
          <div className="container testimonial-grid">
            <div>
              <span className="section-kicker">sacrro experience</span>
              <h2>Designed for business owners who value precision.</h2>
            </div>
            <blockquote>
              “A professional service experience should feel clear, timely, and
              accountable. That is the direction this sacrro landing page now
              communicates.”
              <cite>sacrro service promise</cite>
            </blockquote>
          </div>
        </section>

        <section className="section faq-section" id="faq">
          <div className="container faq-grid">
            <div>
              <span className="section-kicker">FAQ</span>
              <h2>Questions before working with sacrro.</h2>
            </div>
            <div className="faq-list">
              {faqs.map(({ question, answer }, index) => {
                const isOpen = openFaqIndex === index;
                const answerId = `faq-answer-${index}`;

                return (
                  <div className={`faq-item ${isOpen ? 'is-open' : ''}`} key={question}>
                    <button
                      aria-controls={answerId}
                      aria-expanded={isOpen}
                      className="faq-question"
                      type="button"
                      onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                    >
                      <span>{question}</span>
                      <ChevronDown size={18} />
                    </button>
                    <div className="faq-answer" id={answerId} hidden={!isOpen}>
                      <p>{answer}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      <a
        aria-label="Chat with sacrro on WhatsApp"
        className="whatsapp-float"
        href={whatsappLink}
        rel="noreferrer"
        target="_blank"
      >
        <span className="whatsapp-pulse" />
        <MessageCircle size={26} />
        <span className="whatsapp-label">WhatsApp</span>
      </a>

      <footer className="footer">
        <div className="container footer-grid">
          <div>
            <a className="brand footer-brand" href="#home">
              <span className="brand-mark">S</span>
              <span>sacrro</span>
            </a>
            <p>
              Business registration, accounting, taxation, legal compliance, and
              web technology services under one professional brand.
            </p>
          </div>
          <div>
            <h3>Services</h3>
            <a href="#services">Business registration</a>
            <a href="#services">Accounting and tax</a>
            <a href="#services">Legal compliance</a>
            <a href="#technology">Website creation</a>
            <a href="#technology">AI integration</a>
            <a href="#technology">Application development</a>
          </div>
          <div>
            <h3>Contact</h3>
            <a href="tel:+917717764690">+91 77177 64690</a>
            <p className="registered-office">
              Registered office: 7th A Cross Rd, Kathreguppe, Banashankari 3rd
              Stage, Banashankari, Bengaluru, Karnataka 560085
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
