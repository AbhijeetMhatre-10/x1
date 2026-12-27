import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useSelector } from 'react-redux';
import {
  ArrowUpRight,
  CheckCircle2,
  Cpu,
  Github,
  Layers,
  LayoutGrid,
  List,
  Sparkles,
  X,
} from 'lucide-react';
import { PROJECTS } from '../data/projects';

export default function Projects() {
  const isMotionOn = useSelector((state) => state.app.isMotionOn);
  const [viewMode, setViewMode] = useState('grid');
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    if (!selectedProject) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event) => {
      if (event.key === 'Escape') setSelectedProject(null);
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedProject]);

  return (
    <section
      id="projects"
      className="relative w-full overflow-hidden border-t-2 border-[#CA6180]/25 bg-[#FCB7C7] py-14 text-[#3B1826] sm:py-24 lg:py-32"
    >
      {/* Decorative soft glow accents */}
      <div
        className="pointer-events-none absolute top-12 -left-24 h-72 w-72 rounded-full bg-[#F7FFE0]/45 blur-3xl sm:h-80 sm:w-80"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute right-0 bottom-12 h-72 w-72 rounded-full bg-[#9ED3DC]/45 blur-3xl sm:h-80 sm:w-80"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-340 px-4 sm:px-8 lg:px-12">
        {/* Header Row */}
        <div className="mb-8 flex flex-col justify-between gap-5 sm:mb-12 md:flex-row md:items-end">
          <div>
            <div className="font-mono-tech mb-3 flex items-center gap-3 text-[10px] font-semibold tracking-[0.22em] text-[#CA6180] uppercase sm:text-[11px] sm:tracking-[0.26em]">
              <span className="h-0.5 w-8 bg-[#CA6180] sm:w-10" />
              <span>03 / Selected Projects</span>
            </div>
            <h2 className="font-ciclo text-[clamp(1.75rem,4.5vw,4rem)] leading-[1.02] font-black tracking-tight text-[#3B1826] uppercase">
              Featured{' '}
              <span className="font-normal tracking-normal normal-case text-[#CA6180]">
                Builds
              </span>
            </h2>
          </div>

          {/* Interactive Grid / List Switch */}
          <div className="inline-flex w-fit items-center gap-1 rounded-full border-2 border-[#CA6180]/30 bg-[#F7FFE0] p-1 shadow-sm">
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              aria-pressed={viewMode === 'grid'}
              className={`font-mono-tech inline-flex min-h-9.5 cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.12em] uppercase transition-colors ${
                viewMode === 'grid'
                  ? 'bg-[#CA6180] text-[#F7FFE0]'
                  : 'text-[#3B1826]/75 hover:text-[#CA6180]'
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
              Grid
            </button>
            <button
              type="button"
              onClick={() => setViewMode('list')}
              aria-pressed={viewMode === 'list'}
              className={`font-mono-tech inline-flex min-h-9.5 cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.12em] uppercase transition-colors ${
                viewMode === 'list'
                  ? 'bg-[#CA6180] text-[#F7FFE0]'
                  : 'text-[#3B1826]/75 hover:text-[#CA6180]'
              }`}
            >
              <List className="h-3.5 w-3.5" aria-hidden="true" />
              List
            </button>
          </div>
        </div>

        {/* Projects Grid / List */}
        {viewMode === 'grid' ? (
          <div className="grid grid-cols-1 gap-5 sm:gap-6 md:grid-cols-2 lg:gap-8">
            {PROJECTS.map((project, idx) => (
              <motion.article
                key={project.id}
                data-cursor="project"
                data-cursor-label="VIEW ↗"
                initial={isMotionOn ? { opacity: 0, y: 26 } : false}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{
                  duration: 0.55,
                  delay: isMotionOn ? idx * 0.08 : 0,
                  ease: [0.16, 1, 0.3, 1],
                }}
                onClick={() => setSelectedProject(project)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedProject(project);
                  }
                }}
                className="group flex h-full min-w-0 cursor-pointer flex-col overflow-hidden rounded-2xl border-2 border-[#3B1826]/14 bg-[#F7FFE0] shadow-[0_18px_46px_rgba(202,97,128,0.18)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#CA6180] hover:shadow-[0_26px_64px_rgba(202,97,128,0.28)] sm:rounded-[28px]"
              >
                {/* Hover Preview Media */}
                <div className="relative aspect-16/10 w-full overflow-hidden border-b-2 border-[#3B1826]/10 bg-[#9ED3DC]">
                  <img
                    src={project.image}
                    alt={`${project.title} preview`}
                    className={`h-full w-full object-cover transition-transform duration-700 ease-out ${
                      isMotionOn ? 'group-hover:scale-105' : ''
                    }`}
                  />
                  <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-[#CA6180]/30 via-transparent to-transparent opacity-60 transition-opacity group-hover:opacity-20" />

                  <div className="font-mono-tech absolute top-3 left-3 inline-flex max-w-[calc(100%-1.5rem)] items-center gap-1.5 rounded-full border border-[#3B1826]/15 bg-[#F7FFE0]/92 px-2.5 py-1 text-[9.5px] font-semibold tracking-[0.12em] text-[#3B1826] uppercase backdrop-blur-md sm:top-4 sm:left-4 sm:px-3 sm:text-[10px] sm:tracking-[0.14em]">
                    <span
                      className="h-2 w-2 shrink-0 rounded-full"
                      style={{ backgroundColor: project.accent }}
                    />
                    <span className="truncate">
                      {project.index} · {project.category}
                    </span>
                  </div>

                  <span className="font-mono-tech absolute right-3 bottom-3 inline-flex items-center gap-1 rounded-full bg-[#CA6180] px-2.5 py-1 text-[9.5px] font-semibold tracking-widest text-[#F7FFE0] uppercase shadow-md transition-transform duration-300 group-hover:scale-105 sm:right-4 sm:bottom-4 sm:px-3.5 sm:py-1.5 sm:text-[10px] sm:tracking-[0.12em]">
                    Inspect Case
                    <ArrowUpRight className="h-3 w-3 shrink-0" aria-hidden="true" />
                  </span>
                </div>

                {/* Card Body */}
                <div className="flex flex-1 flex-col p-4 sm:p-6">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <h3 className="font-ciclo text-lg font-black tracking-tight text-[#3B1826] sm:text-2xl">
                        {project.title}
                      </h3>
                      <p className="font-mono-tech mt-1 text-[10px] font-semibold tracking-[0.08em] text-[#CA6180] uppercase sm:text-[11px] sm:tracking-widest">
                        {project.subtitle}
                      </p>
                    </div>
                    <span className="font-mono-tech shrink-0 rounded-full bg-[#9ED3DC]/45 px-2.5 py-1 text-[10px] font-semibold text-[#3B1826] sm:text-[11px]">
                      {project.year}
                    </span>
                  </div>

                  <p className="mt-3 flex-1 text-sm leading-relaxed text-[#5E2E42] sm:mt-4">
                    {project.summary}
                  </p>

                  {/* Tech Tags */}
                  <div className="mt-4 flex flex-wrap gap-1.5 sm:mt-5">
                    {project.tags.slice(0, 5).map((tag) => (
                      <span
                        key={tag}
                        className="font-mono-tech rounded-full border border-[#CA6180]/25 bg-[#9ED3DC]/32 px-2.5 py-1 text-[10px] font-semibold tracking-wide text-[#3B1826]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Action Links */}
                  <div className="mt-5 flex flex-wrap items-center gap-2.5 border-t border-[#CA6180]/20 pt-4 sm:mt-6 sm:gap-3">
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="font-mono-tech inline-flex min-h-10.5 flex-1 items-center justify-center gap-1.5 rounded-full bg-[#CA6180] px-4 py-2 text-[11px] font-semibold tracking-[0.12em] text-[#F7FFE0] uppercase transition-colors hover:bg-[#9ED3DC] hover:text-[#3B1826] sm:flex-initial"
                    >
                      Live Demo
                      <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
                    </a>
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="font-mono-tech inline-flex min-h-10.5 flex-1 items-center justify-center gap-1.5 rounded-full border-2 border-[#CA6180]/40 px-4 py-1.5 text-[11px] font-semibold tracking-[0.12em] text-[#CA6180] uppercase transition-colors hover:bg-[#FCB7C7] hover:text-[#3B1826] sm:flex-initial"
                    >
                      <Github className="h-3.5 w-3.5 shrink-0" />
                      GitHub
                    </a>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        ) : (
          <div className="divide-y-2 divide-[#CA6180]/18 overflow-hidden rounded-2xl border-2 border-[#3B1826]/14 bg-[#F7FFE0] shadow-[0_18px_48px_rgba(202,97,128,0.16)] sm:rounded-[28px]">
            {PROJECTS.map((project) => (
              <div
                key={project.id}
                data-cursor="project"
                data-cursor-label="VIEW ↗"
                onClick={() => setSelectedProject(project)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedProject(project);
                  }
                }}
                className="group flex cursor-pointer flex-col gap-4 p-4 transition-colors hover:bg-[#9ED3DC]/25 sm:p-6 lg:grid lg:grid-cols-12 lg:items-center lg:gap-5"
              >
                <div className="flex min-w-0 items-center gap-3 sm:gap-4 lg:col-span-5">
                  <span className="font-mono-tech shrink-0 text-xs font-bold text-[#CA6180]">
                    {project.index}
                  </span>
                  <div className="h-14 w-20 shrink-0 overflow-hidden rounded-xl border border-[#3B1826]/15 bg-[#9ED3DC] sm:h-16 sm:w-24">
                    <img
                      src={project.image}
                      alt={`${project.title} thumbnail`}
                      className={`h-full w-full object-cover transition-transform duration-500 ${
                        isMotionOn ? 'group-hover:scale-110' : ''
                      }`}
                    />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-ciclo text-base font-black text-[#3B1826] sm:text-xl">
                      {project.title}
                    </h3>
                    <p className="font-mono-tech truncate text-[10px] font-semibold tracking-wider text-[#CA6180] uppercase sm:text-[11px]">
                      {project.category}
                    </p>
                  </div>
                </div>

                <p className="text-sm leading-relaxed text-[#5E2E42] lg:col-span-4">
                  {project.summary}
                </p>

                <div className="flex flex-wrap items-center gap-2 lg:col-span-3 lg:justify-end">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="font-mono-tech inline-flex min-h-9.5 flex-1 items-center justify-center gap-1 rounded-full bg-[#CA6180] px-3.5 py-1.5 text-[10px] font-semibold tracking-widest text-[#F7FFE0] uppercase hover:bg-[#9ED3DC] hover:text-[#3B1826] sm:flex-initial"
                  >
                    Live
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="font-mono-tech inline-flex min-h-9.5 flex-1 items-center justify-center gap-1 rounded-full border-2 border-[#CA6180]/40 px-3.5 py-1 text-[10px] font-semibold tracking-widest text-[#CA6180] uppercase hover:bg-[#FCB7C7] hover:text-[#3B1826] sm:flex-initial"
                  >
                    <Github className="h-3 w-3" />
                    Code
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Responsive Detail Modal (Bottom-sheet style on mobile, centered dialog on tablet/desktop) */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            key="modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: isMotionOn ? 0.22 : 0.01 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-120 flex items-end justify-center bg-[#CA6180]/72 p-0 backdrop-blur-md sm:items-center sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              key={selectedProject.id}
              initial={isMotionOn ? { opacity: 0, y: 36, scale: 0.97 } : false}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={isMotionOn ? { opacity: 0, y: 28, scale: 0.97 } : { opacity: 0 }}
              transition={{ duration: isMotionOn ? 0.3 : 0.01, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[92svh] w-full max-w-3xl flex-col overflow-hidden rounded-t-[28px] border-2 border-[#CA6180]/40 bg-[#F7FFE0] text-[#3B1826] shadow-[0_32px_90px_rgba(59,24,38,0.35)] sm:rounded-[28px]"
            >
              {/* Close button */}
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="absolute top-3 right-3 z-20 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border-2 border-[#F7FFE0] bg-[#CA6180] text-[#F7FFE0] shadow-md transition-colors hover:bg-[#9ED3DC] hover:text-[#3B1826] sm:top-4 sm:right-4"
              >
                <X className="h-5 w-5" />
              </button>

              {/* Pinned Modal Header Image */}
              <div className="relative min-h-42 w-full shrink-0 overflow-hidden border-b-2 border-[#CA6180]/25 bg-[#9ED3DC] sm:aspect-16/7 sm:min-h-0">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-linear-to-t from-[#F7FFE0] via-[#F7FFE0]/32 to-transparent" />
                <div className="absolute right-14 bottom-3.5 left-4 sm:right-16 sm:bottom-4 sm:left-6">
                  <p className="font-mono-tech inline-flex max-w-full truncate rounded-full bg-[#CA6180] px-2.5 py-1 text-[9.5px] font-semibold tracking-[0.14em] text-[#F7FFE0] uppercase sm:px-3 sm:text-[10px] sm:tracking-[0.18em]">
                    {selectedProject.index} · {selectedProject.category} · {selectedProject.year}
                  </p>
                  <h3
                    id="project-modal-title"
                    className="font-ciclo mt-1.5 text-xl leading-tight font-black text-[#3B1826] sm:mt-2 sm:text-3xl"
                  >
                    {selectedProject.title}
                  </h3>
                </div>
              </div>

              {/* Scrollable Modal Body */}
              <div
                data-lenis-prevent
                className="flex-1 space-y-5 overflow-y-auto overscroll-contain p-4 sm:space-y-6 sm:p-8"
              >
                {/* Impact Callout */}
                <div className="flex items-start gap-3 rounded-2xl border-2 border-[#3B1826]/10 bg-[#9ED3DC]/45 p-3.5 sm:p-4">
                  <Sparkles className="mt-0.5 h-5 w-5 shrink-0 text-[#CA6180]" />
                  <div className="min-w-0">
                    <p className="font-mono-tech text-[10px] font-bold tracking-[0.18em] text-[#CA6180] uppercase">
                      Outcome Snapshot
                    </p>
                    <p className="mt-1 text-sm font-semibold text-[#3B1826]">
                      {selectedProject.impact}
                    </p>
                  </div>
                </div>

                {/* Problem & Architecture */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="rounded-2xl border-2 border-[#CA6180]/25 bg-[#FCB7C7]/35 p-4 sm:p-5">
                    <h4 className="font-mono-tech flex items-center gap-2 text-[11px] font-bold tracking-[0.16em] text-[#CA6180] uppercase">
                      <Layers className="h-3.5 w-3.5 shrink-0" />
                      Problem
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-[#3B1826]/90 sm:mt-2.5">
                      {selectedProject.problem}
                    </p>
                  </div>

                  <div className="rounded-2xl border-2 border-[#9ED3DC]/65 bg-[#9ED3DC]/25 p-4 sm:p-5">
                    <h4 className="font-mono-tech flex items-center gap-2 text-[11px] font-bold tracking-[0.16em] text-[#3B1826] uppercase">
                      <Cpu className="h-3.5 w-3.5 shrink-0 text-[#CA6180]" />
                      Architecture
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-[#3B1826]/90 sm:mt-2.5">
                      {selectedProject.architecture}
                    </p>
                  </div>
                </div>

                {/* Key Features */}
                <div>
                  <h4 className="font-mono-tech mb-3 text-[11px] font-bold tracking-[0.18em] text-[#CA6180] uppercase">
                    Key Features
                  </h4>
                  <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {selectedProject.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-[#3B1826]"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#CA6180]" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tech Stack Chips */}
                <div className="flex flex-wrap gap-1.5">
                  {selectedProject.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-mono-tech rounded-full border border-[#CA6180]/30 bg-white px-3 py-1 text-[11px] font-medium text-[#3B1826]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Sticky Footer Action Bar */}
              <div className="flex shrink-0 flex-wrap items-center gap-2.5 border-t-2 border-[#CA6180]/18 bg-[#F7FFE0] px-4 pt-3.5 pb-[max(1rem,env(safe-area-inset-bottom))] sm:gap-3 sm:px-8 sm:py-4">
                <a
                  href={selectedProject.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="font-mono-tech inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-full bg-[#CA6180] px-5 py-2.5 text-xs font-semibold tracking-[0.12em] text-[#F7FFE0] uppercase transition-colors hover:bg-[#9ED3DC] hover:text-[#3B1826] sm:flex-initial"
                >
                  Open Live Demo
                  <ArrowUpRight className="h-4 w-4 shrink-0" />
                </a>
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="font-mono-tech inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-full border-2 border-[#CA6180]/45 px-5 py-2 text-xs font-semibold tracking-[0.12em] text-[#CA6180] uppercase transition-colors hover:bg-[#FCB7C7] hover:text-[#3B1826] sm:flex-initial"
                >
                  <Github className="h-4 w-4 shrink-0" />
                  View Source
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
