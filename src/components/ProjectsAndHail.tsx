import { useState } from 'react';
import {
  ArrowRight,
  Camera,
  Check,
  CloudLightning,
  MapPin,
  Phone,
  ShieldCheck,
  Users,
  X,
} from 'lucide-react';
import {
  IMAGES,
  PHONE_DISPLAY,
  PHONE_HREF,
  PROJECT_CATEGORIES,
  PROJECTS,
  WHY_ITEMS,
  type ProjectItem,
} from '../data/siteData';

const WHY_ICONS = {
  users: Users,
  camera: Camera,
  shield: ShieldCheck,
};

export function ProjectsAndHail() {
  const [activeCategory, setActiveCategory] = useState<(typeof PROJECT_CATEGORIES)[number]>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [showClaimsModal, setShowClaimsModal] = useState(false);

  const visibleProjects =
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <>
      {/* Recent Work / Projects Section */}
      <section id="projects" className="py-20 lg:py-[100px] bg-white">
        <div className="w-[min(1200px,100%-32px)] sm:w-[min(1200px,100%-48px)] mx-auto">
          <div className="flex flex-wrap justify-between items-end gap-6 mb-9">
            <div>
              <span className="inline-flex items-center gap-3 font-display font-semibold text-[13px] tracking-[0.22em] uppercase text-amber-text eyebrow-line">
                Recent work
              </span>
              <h2 className="mt-4 text-[clamp(34px,4.4vw,58px)]">
                Our <em className="not-italic text-amber-text">projects</em>
              </h2>
            </div>

            <button
              type="button"
              onClick={() => setActiveCategory('All')}
              className="inline-flex items-center gap-2 border-2 border-ink hover:bg-ink hover:text-white text-ink font-display font-semibold uppercase tracking-[0.1em] text-[14.5px] px-6 py-3 rounded-[6px] transition-colors cursor-pointer whitespace-nowrap"
            >
              All projects
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Interactive Filter Controls */}
          <div className="flex flex-wrap gap-2.5 mb-8">
            {PROJECT_CATEGORIES.map((cat) => {
              const isOn = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`px-5 py-2.5 rounded-full font-display font-semibold uppercase tracking-[0.1em] text-[13.5px] border transition-all duration-200 cursor-pointer whitespace-nowrap ${
                    isOn
                      ? 'bg-ink border-ink text-white'
                      : 'bg-white border-hairline text-ink hover:bg-ink hover:border-ink hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {/* 3-Column Project Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {visibleProjects.map((project) => (
              <button
                key={project.id}
                type="button"
                onClick={() => setSelectedProject(project)}
                className="group text-left bg-white border border-hairline rounded-[16px] overflow-hidden flex flex-col transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_30px_50px_-30px_rgba(19,36,58,0.55)] cursor-pointer"
              >
                <div className="relative h-[260px] w-full overflow-hidden bg-ink-deep">
                  <img
                    src={project.image}
                    alt={project.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="absolute left-4 top-4 bg-ink-deep/85 text-white text-[13px] font-semibold px-3.5 py-1.5 rounded-full backdrop-blur-sm">
                    {project.category}
                  </span>
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <h3 className="text-[21px] leading-tight text-ink mb-2">{project.title}</h3>
                  <div className="flex items-center gap-1.5 text-[14.5px] text-muted-txt mb-5">
                    <MapPin className="w-4 h-4 text-amber-text shrink-0" />
                    <span>{project.location}</span>
                  </div>
                  <span className="mt-auto inline-flex items-center gap-2 font-display font-semibold uppercase tracking-[0.14em] text-[13.5px] text-amber-text">
                    View project
                    <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Hail & Storm Damage Split Section */}
      <section id="hail" className="py-20 lg:py-[100px] bg-white pt-4 lg:pt-8">
        <div className="w-[min(1200px,100%-32px)] sm:w-[min(1200px,100%-48px)] mx-auto">
          <div className="bg-ink-deep text-white rounded-[20px] overflow-hidden grid lg:grid-cols-2 items-stretch shadow-[0_36px_70px_-38px_rgba(13,24,40,0.65)]">
            <div className="relative min-h-[340px] lg:min-h-full overflow-hidden">
              <img
                src={IMAGES.storm}
                alt="Storm clouds above a Denver residential roof with emergency tarping"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-ink-deep/80 via-transparent to-transparent"
              />
              <div className="absolute left-5 bottom-5 inline-flex items-center gap-2 bg-ink-deep/85 backdrop-blur-md border border-amber-brand/50 text-amber-brand px-4 py-2 rounded-full text-[13.5px] font-semibold">
                <CloudLightning className="w-4 h-4" />
                <span>Hail season · April – September</span>
              </div>
            </div>

            <div className="p-8 sm:p-12 lg:p-14 flex flex-col justify-center">
              <span className="inline-flex items-center gap-3 font-display font-semibold text-[13px] tracking-[0.22em] uppercase text-amber-brand eyebrow-line">
                Hail &amp; storm damage
              </span>
              <h2 className="mt-4 mb-5 text-white text-[clamp(34px,4vw,52px)]">
                Hit by hail? <em className="not-italic text-amber-brand">We tarp it today.</em>
              </h2>
              <p className="text-[17.5px] leading-[1.6] text-[#C4CDD8] mb-7">
                Denver sits in the middle of Hail Alley. When a storm rolls off the foothills,
                damage is often invisible from the ground — and insurance claims have deadlines.
                Our crew tarps active leaks the same day, documents every hit and meets your
                adjuster on the roof.
              </p>

              <ul className="space-y-3 mb-9">
                {[
                  'Same-day emergency tarping, 7 days a week',
                  'Photo damage report ready for your insurer',
                  'Class 4 impact-resistant shingle options',
                  'You pay only your deductible on approved claims',
                ].map((line) => (
                  <li key={line} className="flex items-start gap-3 text-[#E6ECF3] font-semibold text-[16px]">
                    <Check className="w-5 h-5 text-amber-brand shrink-0 mt-0.5" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-3.5">
                <a
                  href={PHONE_HREF}
                  className="inline-flex items-center justify-center gap-2.5 bg-amber-brand hover:bg-amber-hover text-ink font-display font-semibold uppercase tracking-[0.1em] text-[15px] px-7 py-4 rounded-[6px] transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap tabular-nums"
                >
                  <Phone className="w-[18px] h-[18px]" />
                  {PHONE_DISPLAY}
                </a>
                <button
                  type="button"
                  onClick={() => setShowClaimsModal(true)}
                  className="inline-flex items-center justify-center border-2 border-white/70 hover:bg-white hover:text-ink text-white font-display font-semibold uppercase tracking-[0.1em] text-[15px] px-7 py-4 rounded-[6px] transition-colors cursor-pointer whitespace-nowrap"
                >
                  How claims work
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Peakline Section */}
      <section className="py-20 lg:py-[100px] bg-cream-dark">
        <div className="w-[min(1200px,100%-32px)] sm:w-[min(1200px,100%-48px)] mx-auto text-center">
          <span className="inline-flex items-center gap-3 font-display font-semibold text-[13px] tracking-[0.22em] uppercase text-amber-text eyebrow-line">
            Why Peakline
          </span>
          <h2 className="mt-4 text-[clamp(34px,4.4vw,58px)] max-w-[700px] mx-auto">
            Three reasons Denver <em className="not-italic text-amber-text">calls us first</em>
          </h2>

          <div className="grid md:grid-cols-3 gap-6 mt-14 text-left">
            {WHY_ITEMS.map((item) => {
              const Icon = WHY_ICONS[item.icon];
              return (
                <div
                  key={item.num}
                  className="group relative bg-white border border-hairline rounded-[10px] p-9 overflow-hidden transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_30px_50px_-30px_rgba(19,36,58,0.5)]"
                >
                  <div
                    aria-hidden="true"
                    className="absolute left-0 top-0 w-full h-1 bg-amber-brand scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute right-6 top-4 font-display font-bold text-[62px] leading-none text-ink/6 select-none tabular-nums"
                  >
                    {item.num}
                  </span>
                  <div className="w-[58px] h-[58px] rounded-full bg-ink text-amber-brand grid place-items-center mb-6">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-[24px] text-ink mb-2.5">{item.title}</h3>
                  <p className="text-[16px] text-muted-txt leading-[1.6]">{item.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Project Detail Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-[100] bg-ink-deep/75 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="bg-white rounded-[16px] max-w-[620px] w-full overflow-hidden shadow-2xl border border-hairline max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-64 bg-ink-deep">
              <img
                src={selectedProject.image}
                alt={selectedProject.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                aria-label="Close project details"
                onClick={() => setSelectedProject(null)}
                className="absolute right-4 top-4 w-10 h-10 rounded-full bg-ink-deep/85 text-white grid place-items-center hover:bg-amber-brand hover:text-ink transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
              <span className="absolute left-4 bottom-4 bg-ink-deep/85 text-white text-[13px] font-semibold px-3.5 py-1.5 rounded-full">
                {selectedProject.category} · {selectedProject.duration}
              </span>
            </div>

            <div className="p-7">
              <div className="flex items-center gap-1.5 text-[14px] text-amber-text font-semibold mb-1.5">
                <MapPin className="w-4 h-4" />
                <span>{selectedProject.location}</span>
                <span aria-hidden="true">·</span>
                <span>{selectedProject.material}</span>
              </div>
              <h3 className="text-[28px] text-ink mb-3">{selectedProject.title}</h3>
              <p className="text-[16px] text-body-txt mb-5 leading-[1.6]">
                {selectedProject.summary}
              </p>

              <div className="border-t border-hairline pt-4 mb-6">
                <div className="font-display font-semibold uppercase tracking-[0.14em] text-[12.5px] text-muted-txt mb-3">
                  Scope completed
                </div>
                <ul className="grid sm:grid-cols-2 gap-2.5">
                  {selectedProject.scope.map((line) => (
                    <li key={line} className="flex items-start gap-2 text-[14.5px] font-medium text-ink">
                      <Check className="w-4 h-4 text-amber-hover shrink-0 mt-0.5" />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href="#quote"
                onClick={() => setSelectedProject(null)}
                className="inline-flex items-center gap-2 bg-amber-brand hover:bg-amber-hover text-ink font-display font-semibold uppercase tracking-[0.1em] text-[15px] px-7 py-3.5 rounded-[6px]"
              >
                Request similar estimate
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      )}

      {/* How Claims Work Modal */}
      {showClaimsModal && (
        <div
          className="fixed inset-0 z-[100] bg-ink-deep/75 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setShowClaimsModal(false)}
        >
          <div
            className="bg-white rounded-[16px] max-w-[540px] w-full p-7 shadow-2xl border border-hairline"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 mb-5">
              <div>
                <div className="font-display font-semibold uppercase tracking-[0.16em] text-[12.5px] text-amber-text">
                  Hail insurance guide
                </div>
                <h3 className="text-[28px] text-ink mt-1">How storm claims work</h3>
              </div>
              <button
                type="button"
                aria-label="Close claims guide"
                onClick={() => setShowClaimsModal(false)}
                className="w-9 h-9 rounded-full border border-hairline text-ink grid place-items-center hover:bg-cream cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <ol className="space-y-4 mb-6">
              {[
                ['1. Same-day inspection & tarp', 'We stop active water intrusion and photograph hail hits, bruised mat, and creased shingles.'],
                ['2. File with confidence', 'Use our annotated photo report to open your claim only when damage actually justifies one.'],
                ['3. Adjuster roof walk', 'Your project manager meets the adjuster on-site to ensure every damaged slope and flashing is included.'],
                ['4. One-day rebuild', 'You pay only your policy deductible on approved claims; we handle permits and final insurer paperwork.'],
              ].map(([title, desc]) => (
                <li key={title} className="border-b border-hairline pb-3 last:border-b-0 last:pb-0">
                  <div className="font-semibold text-ink text-[16px]">{title}</div>
                  <p className="text-[14.5px] text-muted-txt mt-0.5">{desc}</p>
                </li>
              ))}
            </ol>
            <div className="flex flex-wrap gap-3">
              <a
                href="#quote"
                onClick={() => setShowClaimsModal(false)}
                className="inline-flex items-center gap-2 bg-amber-brand hover:bg-amber-hover text-ink font-display font-semibold uppercase tracking-[0.1em] text-[14.5px] px-6 py-3.5 rounded-[6px]"
              >
                Book storm inspection
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href={PHONE_HREF}
                className="inline-flex items-center gap-2 border-2 border-ink text-ink hover:bg-ink hover:text-white font-display font-semibold uppercase tracking-[0.1em] text-[14.5px] px-6 py-3.5 rounded-[6px] tabular-nums"
              >
                {PHONE_DISPLAY}
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
