import { useCallback, useEffect, useState } from 'react';
import {
  ArrowDown,
  ArrowUpRight,
  Database,
  Download,
  FileText,
  Globe,
  Layers,
  Menu,
  PenTool,
  Server,
  Webhook,
  X,
} from 'lucide-react';
import {
  CONTACT_INFO,
  CV_INFO,
  EDUCATION_ITEMS,
  EXPERIENCE_ITEMS,
  EXPERTISE_ITEMS,
  HERO_MEDIA,
  PROJECTS,
  TRAINING_ITEMS,
  type ExpertiseItem,
  type ProjectItem,
} from './data/portfolio';
import { ContactSection } from './components/ContactSection';
import { CvModal } from './components/CvModal';
import { ProjectModal } from './components/ProjectModal';
import { SafeImage } from './components/SafeImage';

const NAV_LINKS = [
  { id: 'projects', label: 'Projects' },
  { id: 'about', label: 'About' },
  { id: 'expertise', label: 'Expertise' },
];

function ExpertiseIcon({ icon }: { icon: ExpertiseItem['icon'] }) {
  const props = { className: 'w-5 h-5 text-light-secondary shrink-0', 'aria-hidden': true as const };
  switch (icon) {
    case 'web':
      return <Globe {...props} />;
    case 'server':
      return <Server {...props} />;
    case 'database':
      return <Database {...props} />;
    case 'design':
      return <PenTool {...props} />;
    case 'api':
      return <Webhook {...props} />;
    case 'layers':
      return <Layers {...props} />;
  }
}

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [prefilledProject, setPrefilledProject] = useState<string | null>(null);
  const [cvModalOpen, setCvModalOpen] = useState(false);

  const featuredProjects = PROJECTS.filter((p) => p.featured);
  const visualProjects = PROJECTS.filter((p) => !p.featured && Boolean(p.image));
  const compactProjects = PROJECTS.filter((p) => !p.featured && !p.image);

  useEffect(() => {
    const sectionIds = [...NAV_LINKS.map((l) => l.id), 'contact'];
    const handleScroll = () => {
      const scrollPos = window.scrollY + 140;
      let current = '';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPos) {
          current = id;
        }
      }
      setActiveSection(current);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleRequestDemo = useCallback((projectTitle: string) => {
    setSelectedProject(null);
    setPrefilledProject(projectTitle);
    setTimeout(() => {
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
  }, []);

  const handleClearPrefill = useCallback(() => {
    setPrefilledProject(null);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface font-body">
      {/* Top Navigation */}
      <header className="sticky top-0 z-30 bg-light-surface/95 backdrop-blur-xs border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 lg:h-20 flex items-center justify-between gap-2 sm:gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#top"
            onClick={() => setMobileMenuOpen(false)}
            className="inline-flex items-center gap-2.5 font-headline text-lg sm:text-[22px] font-medium tracking-tight text-light-on-surface whitespace-nowrap shrink-0"
          >
            <span className="brand-mark" aria-hidden="true">KA</span>
            <span>Khalid Abdirizak Adam</span>
          </a>

          {/* Zone 2: Concise single-line navigation links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-6 lg:gap-8"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  className={`font-label text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 py-1 border-b ${
                    isActive
                      ? 'text-light-on-surface border-champagne-gold'
                      : 'text-light-on-surface-variant border-transparent hover:text-light-on-surface hover:border-light-outline-variant'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Single Primary Action + Mobile Drawer Toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#contact"
              className="hidden sm:inline-flex items-center justify-center px-4 py-2 bg-light-primary text-light-on-primary rounded-sm border border-light-primary font-label text-sm font-medium hover:bg-light-primary-container transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              Contact Me
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((open) => !open)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-sm bg-light-surface-container-low text-light-on-surface border border-light-outline-variant cursor-pointer"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        {mobileMenuOpen && (
          <nav
            id="mobile-nav-drawer"
            aria-label="Mobile navigation"
            className="md:hidden px-4 py-4 bg-light-surface-container-low border-t border-light-outline-variant flex flex-col gap-1"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={() => setMobileMenuOpen(false)}
                className="font-label text-[15px] font-medium text-light-on-surface py-2.5 border-b border-light-outline-variant/60 last:border-b-0"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-3 w-full inline-flex items-center justify-center px-4 py-2.5 bg-light-primary text-light-on-primary rounded-sm font-label text-sm font-medium"
            >
              Contact Me
            </a>
          </nav>
        )}
      </header>

      <main id="top" className="flex-1">
        {/* 1. HERO SECTION */}
        <section className="border-b border-light-outline-variant bg-light-surface">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-7 flex flex-col gap-5 lg:gap-6">
              <div className="inline-flex items-center self-start px-3.5 py-1.5 bg-champagne-soft border border-champagne-gold rounded-sm">
                <span className="font-label text-xs font-medium tracking-wide text-light-secondary">
                  Full-Stack Software Developer · Web &amp; Mobile Systems
                </span>
              </div>

              <h1 className="font-display text-[34px] leading-[40px] sm:text-[44px] sm:leading-[50px] lg:text-[56px] lg:leading-[62px] font-semibold tracking-tight text-light-on-surface">
                Full-Stack Software for Real Business Workflows.
              </h1>

              <p className="font-body text-[15px] sm:text-[17px] leading-relaxed text-light-on-surface-variant max-w-prose">
                I am Khalid Abdirizak Adam, a full-stack software developer designing and
                engineering reliable web platforms, mobile apps, business systems, and refined
                digital interfaces that help organizations work faster and serve customers better.
              </p>

              <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 sm:gap-4 pt-1">
                <a
                  href="#projects"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-light-primary text-light-on-primary rounded-sm border border-light-primary font-label text-sm font-medium hover:bg-light-primary-container transition-colors duration-150 whitespace-nowrap"
                >
                  <span>Explore My Work</span>
                  <ArrowDown className="w-4 h-4" aria-hidden="true" />
                </a>

                <a
                  href="#contact"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-light-surface-container-lowest text-light-on-surface rounded-sm border border-light-outline-variant font-label text-sm font-medium hover:border-champagne-gold hover:bg-light-surface-container-low transition-colors duration-150 whitespace-nowrap"
                >
                  <span>Contact Me</span>
                </a>

                <div className="flex items-center gap-4 pt-1 sm:pt-0 sm:pl-2">
                  <button
                    type="button"
                    onClick={() => setCvModalOpen(true)}
                    className="inline-flex items-center gap-1.5 font-label text-sm font-medium text-light-secondary hover:text-light-on-surface transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <FileText className="w-4 h-4" aria-hidden="true" />
                    <span>View CV</span>
                  </button>
                  <span className="text-light-outline-variant" aria-hidden="true">
                    ·
                  </span>
                  <a
                    href={CV_INFO.url}
                    download={CV_INFO.downloadName}
                    className="inline-flex items-center gap-1.5 font-label text-sm font-medium text-light-on-surface-variant hover:text-light-on-surface transition-colors whitespace-nowrap"
                  >
                    <Download className="w-4 h-4" aria-hidden="true" />
                    <span>Download PDF</span>
                  </a>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <figure className="bg-light-surface-container-low p-3 sm:p-4 border border-light-outline-variant rounded">
                <SafeImage
                  src={HERO_MEDIA.src}
                  alt={HERO_MEDIA.alt}
                  fallbackTitle="Engineering × Editorial Craft"
                  className="w-full aspect-[4/3] object-cover rounded-sm"
                />
                <figcaption className="pt-3 mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-light-outline-variant">
                  <span className="font-label text-xs font-medium text-light-on-surface-variant">
                    Engineering × Editorial Craft
                  </span>
                  <span className="font-label text-xs font-medium text-light-secondary">
                    Full-Stack · UI/UX
                  </span>
                </figcaption>
              </figure>
            </div>
          </div>
        </section>

        {/* 4. FEATURED PROJECTS */}
        <section
          id="projects"
          className="border-b border-light-outline-variant bg-light-surface-container-low"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 lg:py-24 flex flex-col gap-8 lg:gap-10">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-light-outline-variant pb-6">
              <div className="flex flex-col gap-1.5">
                <span className="font-label text-xs font-medium uppercase tracking-wider text-light-secondary">
                  Selected Work
                </span>
                <h2 className="font-headline text-[26px] leading-[32px] sm:text-[32px] sm:leading-[38px] lg:text-[36px] lg:leading-[44px] font-medium tracking-tight text-light-on-surface">
                  Featured Projects
                </h2>
              </div>
              <p className="font-body text-[15px] leading-relaxed text-light-on-surface-variant max-w-md">
                Real software systems built to solve operational, commercial, and service-delivery
                challenges. Select any project for a walkthrough.
              </p>
            </div>

            {/* Top 2 Featured Case Studies */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-stretch">
              {featuredProjects.map((project) => (
                <article
                  key={project.id}
                  onClick={() => setSelectedProject(project)}
                  onKeyDown={(e) => {
                    if (e.target === e.currentTarget && (e.key === 'Enter' || e.key === ' ')) {
                      e.preventDefault();
                      setSelectedProject(project);
                    }
                  }}
                  role="button"
                  tabIndex={0}
                  aria-label={`Open walkthrough for ${project.title}`}
                  className="group h-full bg-light-surface-container-lowest border border-light-outline-variant rounded overflow-hidden flex flex-col justify-between hover:border-champagne-gold transition-colors duration-150 cursor-pointer"
                >
                  <div className="flex flex-col">
                    {project.image && (
                      <div className="overflow-hidden border-b border-light-outline-variant bg-light-surface-container">
                        <SafeImage
                          src={project.image}
                          alt={project.imageAlt ?? project.title}
                          fallbackTitle={project.title}
                          className={project.imageFit === 'full' ? "w-full h-64 sm:h-80 object-contain" : "w-full aspect-video object-cover transition-transform duration-300 group-hover:scale-[1.02]"}
                        />
                      </div>
                    )}
                    <div className="p-6 flex flex-col gap-4">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h3 className="font-headline text-[26px] leading-8 font-medium text-light-on-surface">
                          {project.title}
                        </h3>
                        <span className="font-label text-xs font-medium text-light-secondary">
                          {project.category}
                        </span>
                      </div>
                      <p className="font-body text-[15px] leading-relaxed text-light-on-surface-variant">
                        {project.summary}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {(project.focusTags ?? [project.category]).map((tag) => (
                          <span key={tag} className="project-tag">{tag}</span>
                        ))}
                      </div>
                      <div className="flex flex-col gap-1.5 pt-3 border-t border-light-outline-variant">
                        <span className="font-label text-xs font-medium text-light-on-surface">
                          Key Focus: {project.keyFocus}
                        </span>
                        <span className="font-body text-[13px] text-light-on-surface-variant">
                          Contribution: {project.contribution}
                        </span>
                      </div>
                    </div>
                  </div>

                  <footer className="px-6 py-4 bg-light-surface-container border-t border-light-outline-variant flex items-center justify-between gap-4">
                    <span className="font-label text-xs text-light-on-surface-variant">
                      {project.metaLine}
                    </span>
                    <span className="inline-flex items-center gap-1 font-label text-sm font-medium text-light-on-surface group-hover:text-light-secondary transition-colors duration-150 whitespace-nowrap">
                      <span>View Walkthrough</span>
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </span>
                  </footer>
                </article>
              ))}
            </div>

            {/* Additional Verified Projects with Screenshots */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 items-stretch">
              {visualProjects.map((project) => (
                <article
                  key={project.id}
                  onClick={() => setSelectedProject(project)}
                  onKeyDown={(e) => {
                    if (e.target === e.currentTarget && (e.key === 'Enter' || e.key === ' ')) {
                      e.preventDefault();
                      setSelectedProject(project);
                    }
                  }}
                  role="button"
                  tabIndex={0}
                  aria-label={`Open details for ${project.title}`}
                  className="group h-full bg-light-surface-container-lowest border border-light-outline-variant rounded overflow-hidden flex flex-col justify-between hover:border-champagne-gold transition-colors duration-150 cursor-pointer"
                >
                  <div className="flex flex-col">
                    {project.image && (
                      <div
                        className={`overflow-hidden border-b border-light-outline-variant ${
                          project.imageBgClass ?? 'bg-light-surface-container'
                        }`}
                      >
                        <SafeImage
                          src={project.image}
                          alt={project.imageAlt ?? project.title}
                          fallbackTitle={project.title}
                          className={`w-full h-56 object-cover ${
                            project.imageFocus
                              ? project.imageFocus
                              : project.imagePosition === 'top'
                              ? 'object-top'
                              : project.imagePosition === 'middle'
                              ? 'object-[center_48%]'
                              : 'object-center'
                          } transition-transform duration-300 group-hover:scale-[1.03]`}
                        />
                      </div>
                    )}
                    <div className="p-6 flex flex-col gap-2">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-headline text-[22px] leading-7 font-medium text-light-on-surface">
                          {project.title}
                        </h3>
                        <ArrowUpRight
                          className="w-4 h-4 text-light-on-surface-variant group-hover:text-light-secondary shrink-0 mt-1 transition-colors"
                          aria-hidden="true"
                        />
                      </div>
                      <span className="font-label text-xs font-medium text-light-secondary">{project.category}</span>
                      {project.illustrativePreview && <span className="font-label text-xs text-light-on-surface-variant">Illustrative preview</span>}
                      <p className="font-body text-[15px] leading-relaxed text-light-on-surface-variant">
                        {project.summary}
                      </p>
                    </div>
                  </div>
                  <div className="px-6 py-3.5 border-t border-light-outline-variant bg-light-surface-container flex items-center justify-between gap-3">
                    <span className="font-label text-xs font-medium text-light-on-surface-variant truncate">
                      {project.metaLine}
                    </span>
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="shrink-0 inline-flex items-center gap-1 font-label text-xs font-semibold text-light-secondary hover:text-light-on-surface transition-colors whitespace-nowrap"
                      >
                        <span>{project.liveLabel ?? 'Open Link'}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>

            {/* Additional Text-Focused Software Projects */}
            {compactProjects.length > 0 && (
              <div className="grid grid-cols-1 gap-5">
                {compactProjects.map((project) => (
                  <article
                    key={project.id}
                    onClick={() => setSelectedProject(project)}
                    onKeyDown={(e) => {
                      if (e.target === e.currentTarget && (e.key === 'Enter' || e.key === ' ')) {
                        e.preventDefault();
                        setSelectedProject(project);
                      }
                    }}
                    role="button"
                    tabIndex={0}
                    aria-label={`Open details for ${project.title}`}
                    className="group bg-light-surface-container-lowest border border-light-outline-variant rounded p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:border-champagne-gold transition-colors duration-150 cursor-pointer"
                  >
                    <div className="flex flex-col gap-1.5 max-w-2xl">
                      <div className="flex flex-wrap items-baseline gap-2.5">
                        <h3 className="font-headline text-[22px] leading-7 font-medium text-light-on-surface">
                          {project.title}
                        </h3>
                        <span className="font-label text-xs font-medium text-light-secondary">
                          {project.category}
                        </span>
                      </div>
                      <p className="font-body text-[14px] leading-relaxed text-light-on-surface-variant">
                        {project.summary}
                      </p>
                    </div>
                    <div className="flex items-center justify-between sm:justify-end gap-4 shrink-0 pt-3 sm:pt-0 border-t sm:border-t-0 border-light-outline-variant">
                      <span className="font-label text-xs text-light-on-surface-variant">
                        {project.metaLine}
                      </span>
                      <span className="inline-flex items-center gap-1 font-label text-sm font-medium text-light-on-surface group-hover:text-light-secondary transition-colors whitespace-nowrap">
                        <span>Details</span>
                        <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                      </span>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* 2. ABOUT ME */}
        <section
          id="about"
          className="border-b border-light-outline-variant bg-light-surface-container-low"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 lg:py-24 flex flex-col gap-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
              <div className="lg:col-span-4 flex flex-col gap-2">
                <span className="font-label text-xs font-medium uppercase tracking-wider text-light-secondary">
                  About Me · {CONTACT_INFO.location}
                </span>
                <h2 className="font-headline text-[26px] leading-[32px] sm:text-[32px] sm:leading-[38px] lg:text-[36px] lg:leading-[44px] font-medium tracking-tight text-light-on-surface">
                  Thoughtful Engineering for Real Business Workflows
                </h2>
              </div>

              <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6 lg:gap-8">
                <div className="flex flex-col gap-2.5">
                  <h3 className="font-title text-lg font-semibold text-light-on-surface">
                    Background &amp; Capabilities
                  </h3>
                  <p className="font-body text-[15px] leading-relaxed text-light-on-surface-variant">
                    I build end-to-end software systems that solve concrete operational problems—from
                    transportation and business management platforms to point-of-sale and hospital
                    operations software. My focus spans responsive frontend interfaces, structured
                    backend APIs, and relational database design.
                  </p>
                </div>

                <div className="flex flex-col gap-2.5">
                  <h3 className="font-title text-lg font-semibold text-light-on-surface">
                    Problem-Solving &amp; Goals
                  </h3>
                  <p className="font-body text-[15px] leading-relaxed text-light-on-surface-variant">
                    I approach every project by first understanding how customers and staff actually
                    interact with a business. My goal is to translate real operational needs into
                    cohesive, trustworthy digital products that simplify daily workflows, save time,
                    and strengthen long-term brand value.
                  </p>
                </div>
              </div>
            </div>

            {/* Experience, Education & Training from CV */}
            <div className="pt-10 border-t border-light-outline-variant grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
              <div className="lg:col-span-6 flex flex-col gap-5">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="font-headline text-2xl font-medium text-light-on-surface">
                    Experience
                  </h3>
                  <button
                    type="button"
                    onClick={() => setCvModalOpen(true)}
                    className="inline-flex items-center gap-1 font-label text-xs font-medium text-light-secondary hover:text-light-on-surface transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Open Full CV</span>
                  </button>
                </div>

                <div className="flex flex-col gap-5">
                  {EXPERIENCE_ITEMS.map((item) => (
                    <div
                      key={item.id}
                      className="p-5 bg-light-surface-container-lowest border border-light-outline-variant rounded-sm flex flex-col gap-2.5"
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h4 className="font-title text-base font-semibold text-light-on-surface">
                          {item.role}
                        </h4>
                        <span className="font-label text-xs font-medium text-light-secondary tabular-nums">
                          {item.duration}
                        </span>
                      </div>
                      <ul className="flex flex-col gap-1.5 text-sm text-light-on-surface-variant leading-relaxed">
                        {item.highlights.map((point) => (
                          <li key={point} className="flex items-start gap-2">
                            <span
                              className="mt-2 w-1 h-1 rounded-full bg-champagne-gold shrink-0"
                              aria-hidden="true"
                            />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-6 flex flex-col gap-5">
                <h3 className="font-headline text-2xl font-medium text-light-on-surface">
                  Education &amp; Training
                </h3>

                <div className="flex flex-col gap-4">
                  <div className="p-5 bg-light-surface-container-lowest border border-light-outline-variant rounded-sm flex flex-col gap-4">
                    <span className="font-label text-xs font-medium uppercase tracking-wider text-light-secondary">
                      Education
                    </span>
                    <div className="flex flex-col gap-3.5">
                      {EDUCATION_ITEMS.map((edu) => (
                        <div
                          key={edu.id}
                          className="flex flex-wrap items-baseline justify-between gap-2 pb-3 border-b border-light-outline-variant/60 last:pb-0 last:border-b-0"
                        >
                          <div className="flex flex-col">
                            <span className="font-title text-[15px] font-semibold text-light-on-surface">
                              {edu.degree}
                            </span>
                            <span className="font-body text-sm text-light-on-surface-variant">
                              {edu.institution}
                            </span>
                          </div>
                          {edu.year && (
                            <span className="font-label text-xs font-medium text-light-secondary tabular-nums">
                              {edu.year}
                            </span>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="p-5 bg-light-surface-container-lowest border border-light-outline-variant rounded-sm flex flex-col gap-3">
                    <span className="font-label text-xs font-medium uppercase tracking-wider text-light-secondary">
                      Training &amp; Certifications
                    </span>
                    <div className="flex flex-col gap-2">
                      {TRAINING_ITEMS.map((cert) => (
                        <div
                          key={cert.id}
                          className="flex flex-wrap items-baseline justify-between gap-2 text-sm"
                        >
                          <span className="font-medium text-light-on-surface">{cert.title}</span>
                          <span className="text-light-on-surface-variant">{cert.provider}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. TECHNICAL EXPERTISE */}
        <section id="expertise" className="border-b border-light-outline-variant bg-light-surface">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 lg:py-24 flex flex-col gap-8 lg:gap-10">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-light-outline-variant pb-6">
              <div className="flex flex-col gap-1.5">
                <span className="font-label text-xs font-medium uppercase tracking-wider text-light-secondary">
                  Technical Expertise
                </span>
                <h2 className="font-headline text-[26px] leading-[32px] sm:text-[32px] sm:leading-[38px] lg:text-[36px] lg:leading-[44px] font-medium tracking-tight text-light-on-surface">
                  Core Engineering Disciplines
                </h2>
              </div>
              <p className="font-body text-[15px] leading-relaxed text-light-on-surface-variant max-w-md">
                Practical, production-focused capabilities across modern web, backend, and data
                systems.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6 items-stretch">
              {EXPERTISE_ITEMS.map((item) => (
                <article
                  key={item.id}
                  className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded p-6 flex flex-col justify-between gap-4 hover:border-champagne-gold/80 transition-colors duration-150"
                >
                  <div className="flex flex-col gap-3">
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="font-headline text-[22px] leading-7 font-medium text-light-on-surface">
                        {item.title}
                      </h3>
                      <ExpertiseIcon icon={item.icon} />
                    </div>
                    <p className="font-body text-[15px] leading-relaxed text-light-on-surface-variant">
                      {item.description}
                    </p>
                  </div>

                  <p className="pt-3 border-t border-light-outline-variant/80 font-label text-xs font-medium text-light-secondary">
                    {item.skills.join(' · ')}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 5. CONTACT SECTION */}
        <ContactSection
          prefilledProject={prefilledProject}
          onClearPrefill={handleClearPrefill}
        />
      </main>

      {/* 8. FOOTER */}
      <footer className="bg-charcoal-deep text-light-on-primary-container border-t border-dark-outline-variant">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex flex-col gap-1">
            <span className="font-headline text-lg font-medium text-light-on-primary-container">
              Khalid Abdirizak Adam
            </span>
            <span className="font-body text-[13px] text-dark-on-surface-variant">
              Full-Stack Software Developer Portfolio
            </span>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-6 gap-y-2 font-label text-xs font-medium text-dark-on-surface-variant"
          >
            <a href="#about" className="hover:text-dark-secondary transition-colors">
              About
            </a>
            <a href="#projects" className="hover:text-dark-secondary transition-colors">
              Projects
            </a>
            <button
              type="button"
              onClick={() => setCvModalOpen(true)}
              className="hover:text-dark-secondary transition-colors cursor-pointer"
            >
              CV
            </button>
            <a href="#contact" className="hover:text-dark-secondary transition-colors">
              Contact
            </a>
          </nav>
        </div>
      </footer>

      {/* Project Walkthrough Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onRequestDemo={handleRequestDemo}
      />

      {/* CV PDF Preview Modal */}
      <CvModal open={cvModalOpen} onClose={() => setCvModalOpen(false)} />
    </div>
  );
}
