import React, { useState } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight, Expand, MapPin } from 'lucide-react';
import { ArchitectureProject, PROJECTS, ProjectType } from '../data/studioData';
import { LightboxPayload } from './LightboxModal';
import { MediaFrame } from './MediaFrame';

interface ProjectsSectionProps {
  onOpenLightbox: (payload: LightboxPayload) => void;
}

type ProjectFilter = 'All' | ProjectType;

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({ onOpenLightbox }) => {
  const [filter, setFilter] = useState<ProjectFilter>('All');

  const filteredProjects =
    filter === 'All' ? PROJECTS : PROJECTS.filter((project) => project.type === filter);

  return (
    <section
      id="projects"
      className="bg-[#15120F] text-[#F2EEE8] border-t border-[#F2EEE8]/10 py-20 sm:py-28 lg:py-32 scroll-mt-16"
    >
      <div className="max-w-[1360px] mx-auto px-6 sm:px-10 lg:px-16">
        {/* Section Header + Filter Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-12 sm:pb-16 border-b border-[#F2EEE8]/12">
          <div>
            <p className="text-[11.5px] tracking-[0.26em] uppercase text-[#C07A58] font-medium mb-4">
              Selected Portfolio
            </p>
            <h2 className="text-[clamp(2rem,4vw,3.5rem)] font-normal leading-[1.06] tracking-[-0.03em] text-balance">
              Residential &amp; commercial{' '}
              <span className="text-[#F2EEE8]/52">works.</span>
            </h2>
          </div>

          <div className="flex flex-col sm:items-end gap-5">
            <p className="text-[14.5px] leading-[1.6] text-[#F2EEE8]/62 max-w-[400px] lg:text-right">
              Inspect every residence and commercial studio through its scaled floor plan,
              exterior elevation, and finished interior atmosphere.
            </p>

            {/* Interactive Segmented Filter */}
            <div
              role="group"
              aria-label="Filter projects by type"
              className="inline-flex items-center gap-1 p-1 bg-[#1D1915] border border-[#F2EEE8]/12 rounded-lg self-start lg:self-end"
            >
              {(['All', 'Residential', 'Commercial'] as ProjectFilter[]).map((tab) => {
                const isActive = filter === tab;
                const count =
                  tab === 'All'
                    ? PROJECTS.length
                    : PROJECTS.filter((p) => p.type === tab).length;
                return (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setFilter(tab)}
                    className={`px-3.5 py-2 rounded-md text-[12.5px] font-medium transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C07A58] ${
                      isActive
                        ? 'bg-[#F2EEE8] text-[#2A211B]'
                        : 'text-[#F2EEE8]/68 hover:text-[#F2EEE8]'
                    }`}
                  >
                    {tab} <span className="opacity-60 tabular-nums">({count})</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Project Rows */}
        <div className="divide-y divide-[#F2EEE8]/10">
          {filteredProjects.map((project, idx) => (
            <ProjectRow
              key={project.id}
              project={project}
              displayNumber={String(idx + 1).padStart(2, '0')}
              totalCount={String(filteredProjects.length).padStart(2, '0')}
              onOpenLightbox={onOpenLightbox}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

interface ProjectRowProps {
  project: ArchitectureProject;
  displayNumber: string;
  totalCount: string;
  onOpenLightbox: (payload: LightboxPayload) => void;
}

const ProjectRow: React.FC<ProjectRowProps> = ({
  project,
  displayNumber,
  totalCount,
  onOpenLightbox,
}) => {
  const [slideIndex, setSlideIndex] = useState(0);
  const currentSlide = project.slides[slideIndex];

  const handlePrev = () => {
    setSlideIndex((prev) => (prev === 0 ? project.slides.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setSlideIndex((prev) => (prev === project.slides.length - 1 ? 0 : prev + 1));
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      handlePrev();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      handleNext();
    }
  };

  return (
    <article className="py-14 sm:py-18 lg:py-22">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
        {/* LEFT SIDE: Image Slider (Floor Plan, Exterior Elevation, Interior Design) */}
        <div
          className="lg:col-span-7 flex flex-col"
          tabIndex={0}
          onKeyDown={handleKeyDown}
          aria-label={`${project.name} image slider`}
        >
          <div className="relative aspect-[4/3] w-full rounded-[14px] overflow-hidden bg-[#1D1915] border border-[#F2EEE8]/12 shadow-[0_24px_60px_rgba(0,0,0,0.42)] group">
            {/* Active Slide with signature horizontal clip wipe */}
            <div key={currentSlide.id} className="w-full h-full animate-arch-wipe">
              <MediaFrame
                kind={currentSlide.kind}
                imageUrl={currentSlide.imageUrl}
                imagePosition={currentSlide.imagePosition}
                floorPlanId={currentSlide.floorPlanId}
                alt={`${project.name} — ${currentSlide.label}`}
              />
            </div>

            {/* Subtle bottom contrast scrim for label legibility on photos */}
            {currentSlide.kind === 'photo' && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#15120F]/85 via-[#15120F]/35 to-transparent"
              />
            )}

            {/* Top-left quiet slide caption indicator (non-pill architectural caption block) */}
            <div className="absolute top-3.5 left-3.5 sm:top-4 sm:left-4 bg-[#15120F]/84 backdrop-blur-sm border border-[#F2EEE8]/14 rounded-[8px] px-3 py-1.5 pointer-events-none">
              <span className="text-[11px] font-mono-tech tracking-[0.16em] uppercase text-[#C07A58]">
                0{slideIndex + 1} / 03
              </span>
              <span className="mx-2 text-[#F2EEE8]/30" aria-hidden="true">
                /
              </span>
              <span className="text-[11.5px] font-medium tracking-[0.06em] text-[#F2EEE8]">
                {currentSlide.label}
              </span>
            </div>

            {/* Top-right expand button */}
            <button
              type="button"
              onClick={() =>
                onOpenLightbox({
                  title: `${project.name} — ${currentSlide.label}`,
                  subtitle: `${project.type} · ${project.siteSize} · ${project.roadOrientation}-Facing`,
                  caption: currentSlide.caption,
                  kind: currentSlide.kind,
                  imageUrl: currentSlide.imageUrl,
                  imagePosition: currentSlide.imagePosition,
                  floorPlanId: currentSlide.floorPlanId,
                })
              }
              aria-label={`Inspect ${project.name} ${currentSlide.label} fullscreen`}
              className="absolute top-3.5 right-3.5 sm:top-4 sm:right-4 w-10 h-10 rounded-full bg-[#15120F]/80 backdrop-blur-sm border border-[#F2EEE8]/16 text-[#F2EEE8]/80 hover:text-[#F2EEE8] hover:border-[#F2EEE8]/40 flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C07A58]"
            >
              <Expand className="w-4 h-4" />
            </button>

            {/* Previous & Next Slider Buttons */}
            <button
              type="button"
              onClick={handlePrev}
              aria-label={`Previous image for ${project.name}`}
              className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#15120F]/82 backdrop-blur-sm border border-[#F2EEE8]/18 text-[#F2EEE8] hover:bg-[#F2EEE8] hover:text-[#2A211B] flex items-center justify-center transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C07A58]"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={handleNext}
              aria-label={`Next image for ${project.name}`}
              className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#15120F]/82 backdrop-blur-sm border border-[#F2EEE8]/18 text-[#F2EEE8] hover:bg-[#F2EEE8] hover:text-[#2A211B] flex items-center justify-center transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C07A58]"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {/* Direct 3-Slide Selector Bar & Slide Note */}
          <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="grid grid-cols-3 gap-1.5 sm:inline-flex sm:items-center sm:gap-1 bg-[#1C1814] border border-[#F2EEE8]/10 rounded-lg p-1">
              {project.slides.map((slide, sIdx) => {
                const active = sIdx === slideIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => setSlideIndex(sIdx)}
                    className={`px-3 py-2 rounded-md text-[12px] font-medium transition-colors duration-200 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C07A58] ${
                      active
                        ? 'bg-[#C07A58] text-[#15120F]'
                        : 'text-[#F2EEE8]/68 hover:text-[#F2EEE8]'
                    }`}
                  >
                    <span className="hidden sm:inline opacity-75 mr-1 tabular-nums">
                      0{sIdx + 1}
                    </span>
                    {slide.label}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2 text-[12px] text-[#F2EEE8]/55">
              <button
                type="button"
                onClick={handlePrev}
                className="px-2.5 py-1.5 rounded border border-[#F2EEE8]/14 hover:border-[#F2EEE8]/35 text-[#F2EEE8]/80 hover:text-[#F2EEE8] transition-colors cursor-pointer"
              >
                Prev
              </button>
              <button
                type="button"
                onClick={handleNext}
                className="px-2.5 py-1.5 rounded border border-[#F2EEE8]/14 hover:border-[#F2EEE8]/35 text-[#F2EEE8]/80 hover:text-[#F2EEE8] transition-colors cursor-pointer"
              >
                Next
              </button>
            </div>
          </div>

          <p className="mt-3 text-[13.5px] leading-relaxed text-[#F2EEE8]/58">
            {currentSlide.caption}
          </p>
        </div>

        {/* RIGHT SIDE: Project Details & Google Maps Location Button */}
        <div className="lg:col-span-5 flex flex-col justify-between">
          <div>
            {/* Clean unboxed editorial metadata (zero pills) */}
            <div className="flex items-center gap-2 text-[11.5px] tracking-[0.24em] uppercase text-[#F2EEE8]/58">
              <span className="font-mono-tech text-[#C07A58]">
                Project {displayNumber} / {totalCount}
              </span>
              <span aria-hidden="true">·</span>
              <span>{project.type}</span>
            </div>

            <h3 className="mt-3 text-[clamp(1.75rem,2.8vw,2.55rem)] font-medium leading-[1.08] tracking-[-0.025em] text-[#F2EEE8] text-balance">
              {project.name}
            </h3>

            <p className="mt-4 text-[14.5px] leading-[1.65] text-[#F2EEE8]/68">
              {project.summary}
            </p>

            {/* Hairline-divided Architectural Specifications Table */}
            <dl className="mt-7 border-t border-[#F2EEE8]/14 divide-y divide-[#F2EEE8]/10">
              <SpecRow label="Project Type" value={project.type} />
              <SpecRow
                label="Site Size"
                value={`${project.siteSize} (${project.builtUpArea})`}
                mono
              />
              <SpecRow
                label="Road Orientation"
                value={`${project.roadOrientation}-Facing`}
              />
              <SpecRow label="Project Location" value={project.location} />
              <SpecRow label="Year of Completion" value={String(project.year)} mono />
            </dl>
          </div>

          {/* Exact Google Maps Location Link Button */}
          <div className="mt-8 pt-6 border-t border-[#F2EEE8]/12 flex flex-wrap items-center justify-between gap-4">
            <a
              href={project.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 bg-[#EDE3D8] text-[#2A211B] hover:bg-[#F2EEE8] px-5 py-3 rounded-full text-[13px] font-medium transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C07A58]"
            >
              <MapPin className="w-4 h-4 text-[#C07A58]" />
              <span>View Location on Google Maps</span>
              <ArrowUpRight className="w-4 h-4 opacity-70" />
            </a>

            <span className="text-[11.5px] font-mono-tech text-[#F2EEE8]/45">
              {project.coordinates}
            </span>
          </div>
        </div>
      </div>
    </article>
  );
};

function SpecRow({
  label,
  value,
  mono = false,
}: {
  label: string;
  value: string;
  mono?: boolean;
}) {
  return (
    <div className="py-3.5 flex items-baseline justify-between gap-4">
      <dt className="text-[12px] tracking-[0.14em] uppercase text-[#F2EEE8]/50 shrink-0">
        {label}
      </dt>
      <dd
        className={`text-right text-[14.5px] text-[#F2EEE8] font-medium ${
          mono ? 'font-mono-tech text-[13.5px]' : ''
        }`}
      >
        {value}
      </dd>
    </div>
  );
}
