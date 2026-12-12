import React, { useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand } from 'lucide-react';
import { GALLERY_WORKS, GalleryCategory } from '../data/studioData';
import { LightboxPayload } from './LightboxModal';
import { MediaFrame } from './MediaFrame';

interface GallerySectionProps {
  onOpenLightbox: (payload: LightboxPayload) => void;
}

const CATEGORIES: GalleryCategory[] = [
  'All',
  'Exterior Elevations',
  'Interior Designs',
  'Floor Plans',
  'Landscaping',
  'Architectural Studies',
];

export const GallerySection: React.FC<GallerySectionProps> = ({ onOpenLightbox }) => {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('All');
  const [selectedId, setSelectedId] = useState<string>(GALLERY_WORKS[0].id);

  const visibleWorks = useMemo(() => {
    if (activeCategory === 'All') return GALLERY_WORKS;
    return GALLERY_WORKS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const activeIndex = useMemo(() => {
    const idx = visibleWorks.findIndex((item) => item.id === selectedId);
    return idx >= 0 ? idx : 0;
  }, [visibleWorks, selectedId]);

  const activeWork = visibleWorks[activeIndex] ?? visibleWorks[0];

  const handleCategoryChange = (cat: GalleryCategory) => {
    setActiveCategory(cat);
    const nextList =
      cat === 'All' ? GALLERY_WORKS : GALLERY_WORKS.filter((item) => item.category === cat);
    if (nextList.length > 0) {
      setSelectedId(nextList[0].id);
    }
  };

  const handlePrev = () => {
    const nextIdx = activeIndex === 0 ? visibleWorks.length - 1 : activeIndex - 1;
    setSelectedId(visibleWorks[nextIdx].id);
  };

  const handleNext = () => {
    const nextIdx = activeIndex === visibleWorks.length - 1 ? 0 : activeIndex + 1;
    setSelectedId(visibleWorks[nextIdx].id);
  };

  return (
    <section
      id="gallery"
      className="bg-[#15120F] text-[#F2EEE8] border-t border-[#F2EEE8]/10 py-20 sm:py-28 lg:py-32 scroll-mt-16"
    >
      <div className="max-w-[1360px] mx-auto px-6 sm:px-10 lg:px-16">
        {/* Section Heading & Category Filters */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 sm:pb-14">
          <div>
            <p className="text-[11.5px] tracking-[0.26em] uppercase text-[#C07A58] font-medium mb-4">
              Visual Archive
            </p>
            <h2 className="text-[clamp(2rem,4vw,3.5rem)] font-normal leading-[1.06] tracking-[-0.03em] text-balance">
              Elevations, interiors,{' '}
              <span className="text-[#F2EEE8]/52">
                plans &amp; <span className="text-[#C07A58]">landscapes.</span>
              </span>
            </h2>
          </div>

          <p className="text-[14.5px] leading-[1.65] text-[#F2EEE8]/62 max-w-[380px] lg:text-right">
            Select any work below to examine the architectural frame on the left alongside its
            spatial and material notes on the right.
          </p>
        </div>

        {/* Interactive Category Tabs */}
        <div
          role="tablist"
          aria-label="Filter gallery by architectural discipline"
          className="flex items-center gap-1.5 overflow-x-auto pb-2 mb-8 sm:mb-10"
        >
          {CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleCategoryChange(category)}
                className={`px-4 py-2 rounded-lg text-[12.5px] font-medium transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C07A58] ${
                  isActive
                    ? 'bg-[#EDE3D8] text-[#2A211B]'
                    : 'bg-[#1C1814] text-[#F2EEE8]/68 border border-[#F2EEE8]/10 hover:text-[#F2EEE8] hover:border-[#F2EEE8]/24'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Main Two-Column Showcase: Left = Selected Image, Right = Description & Details */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* LEFT SIDE: Selected Gallery Image */}
          <div className="lg:col-span-7">
            <div className="relative aspect-[4/3] w-full rounded-[14px] overflow-hidden bg-[#1D1915] border border-[#F2EEE8]/12 shadow-[0_28px_72px_rgba(0,0,0,0.48)]">
              <div key={activeWork.id} className="w-full h-full animate-arch-wipe">
                <MediaFrame
                  kind={activeWork.kind}
                  imageUrl={activeWork.imageUrl}
                  imagePosition={activeWork.imagePosition}
                  floorPlanId={activeWork.floorPlanId}
                  alt={`${activeWork.title} — ${activeWork.projectRef}`}
                />
              </div>

              {/* Bottom-left architectural caption box matching reference .cap */}
              <div className="absolute bottom-4 left-4 bg-[#15120F]/84 backdrop-blur-sm border border-[#F2EEE8]/14 rounded-[8px] px-3.5 py-2.5 pointer-events-none">
                <div className="text-[10.5px] font-mono-tech tracking-[0.2em] uppercase text-[#C07A58]">
                  {activeWork.category}
                </div>
                <div className="text-[12.5px] font-medium text-[#F2EEE8] mt-0.5">
                  {activeWork.projectRef} · {activeWork.year}
                </div>
              </div>

              {/* Top-right expand button */}
              <button
                type="button"
                onClick={() =>
                  onOpenLightbox({
                    title: activeWork.title,
                    subtitle: `${activeWork.category} · ${activeWork.projectRef} (${activeWork.year})`,
                    caption: activeWork.description,
                    kind: activeWork.kind,
                    imageUrl: activeWork.imageUrl,
                    imagePosition: activeWork.imagePosition,
                    floorPlanId: activeWork.floorPlanId,
                  })
                }
                aria-label={`View ${activeWork.title} fullscreen`}
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-[#15120F]/80 backdrop-blur-sm border border-[#F2EEE8]/16 text-[#F2EEE8]/80 hover:text-[#F2EEE8] hover:border-[#F2EEE8]/40 flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C07A58]"
              >
                <Expand className="w-4 h-4" />
              </button>

              {/* Prev / Next arrows on stage */}
              {visibleWorks.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous gallery work"
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#15120F]/80 backdrop-blur-sm border border-[#F2EEE8]/18 text-[#F2EEE8] hover:bg-[#F2EEE8] hover:text-[#2A211B] flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C07A58]"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next gallery work"
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#15120F]/80 backdrop-blur-sm border border-[#F2EEE8]/18 text-[#F2EEE8] hover:bg-[#F2EEE8] hover:text-[#2A211B] flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C07A58]"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>
          </div>

          {/* RIGHT SIDE: Description & Architectural Notes for Selected Image */}
          <div className="lg:col-span-5 flex flex-col justify-between bg-[#1B1713] border border-[#F2EEE8]/12 rounded-[14px] p-6 sm:p-8 lg:p-10">
            <div>
              {/* Reference-style stage badge + eyebrow */}
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center justify-center bg-[#C07A58] text-[#15120F] font-mono-tech text-[11.5px] font-semibold px-2 py-0.5 rounded-[3px] tabular-nums">
                  {String(activeIndex + 1).padStart(2, '0')}
                </span>
                <span className="text-[11px] tracking-[0.24em] uppercase text-[#F2EEE8]/62">
                  {activeWork.category}
                  <span className="mx-2 opacity-40" aria-hidden="true">
                    /
                  </span>
                  {String(visibleWorks.length).padStart(2, '0')}
                </span>
              </div>

              <h3 className="mt-5 text-[clamp(1.6rem,2.6vw,2.3rem)] font-medium leading-[1.1] tracking-[-0.025em] text-[#F2EEE8] text-balance">
                {activeWork.title}
              </h3>

              <p className="mt-2.5 text-[13px] text-[#F2EEE8]/52">
                <span>{activeWork.projectRef}</span>
                <span className="mx-2 text-[#C07A58]" aria-hidden="true">
                  ·
                </span>
                <span>{activeWork.location}</span>
                <span className="mx-2 text-[#C07A58]" aria-hidden="true">
                  ·
                </span>
                <span className="tabular-nums">{activeWork.year}</span>
              </p>

              <p className="mt-6 text-[15px] leading-[1.68] text-[#F2EEE8]/74">
                {activeWork.description}
              </p>

              {/* Signature reference 22x1px terracotta dashes for architectural notes */}
              <ul className="mt-7 pt-6 border-t border-[#F2EEE8]/12 space-y-3">
                {activeWork.highlights.map((note) => (
                  <li
                    key={note}
                    className="flex items-center gap-3.5 text-[12.5px] tracking-[0.06em] text-[#F2EEE8]/80"
                  >
                    <span
                      aria-hidden="true"
                      className="w-[22px] h-[1px] bg-[#C07A58] shrink-0"
                    />
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Progress indicator & compact Prev/Next controls */}
            <div className="mt-8 pt-5 border-t border-[#F2EEE8]/10">
              <div className="flex items-center justify-between gap-4">
                <span className="text-[11.5px] font-mono-tech text-[#F2EEE8]/50 tabular-nums">
                  PLATE {String(activeIndex + 1).padStart(2, '0')} OF{' '}
                  {String(visibleWorks.length).padStart(2, '0')}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handlePrev}
                    className="px-3 py-1.5 rounded-md border border-[#F2EEE8]/14 text-[12px] text-[#F2EEE8]/80 hover:text-[#F2EEE8] hover:border-[#F2EEE8]/35 transition-colors cursor-pointer"
                  >
                    Previous
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    className="px-3 py-1.5 rounded-md border border-[#F2EEE8]/14 text-[12px] text-[#F2EEE8]/80 hover:text-[#F2EEE8] hover:border-[#F2EEE8]/35 transition-colors cursor-pointer"
                  >
                    Next
                  </button>
                </div>
              </div>
              <div className="mt-3.5 h-[2px] w-full bg-[#F2EEE8]/10 overflow-hidden">
                <div
                  className="h-full bg-[#C07A58] transition-all duration-300"
                  style={{
                    width: `${((activeIndex + 1) / Math.max(1, visibleWorks.length)) * 100}%`,
                  }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Interactive Thumbnail Strip Below Showcase */}
        <div className="mt-8 sm:mt-10 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
          {visibleWorks.map((work, idx) => {
            const isSelected = work.id === activeWork.id;
            return (
              <button
                key={work.id}
                type="button"
                onClick={() => setSelectedId(work.id)}
                aria-label={`Select ${work.title}`}
                aria-pressed={isSelected}
                className={`group text-left rounded-[10px] overflow-hidden border transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C07A58] ${
                  isSelected
                    ? 'border-[#C07A58] bg-[#221D18]'
                    : 'border-[#F2EEE8]/12 bg-[#1A1613] hover:border-[#F2EEE8]/32'
                }`}
              >
                <div className="aspect-[4/3] w-full overflow-hidden">
                  <MediaFrame
                    kind={work.kind}
                    imageUrl={work.imageUrl}
                    imagePosition={work.imagePosition}
                    floorPlanId={work.floorPlanId}
                    alt={work.title}
                    compact
                    className="transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="p-2.5">
                  <div className="text-[10px] font-mono-tech text-[#C07A58] tabular-nums">
                    {String(idx + 1).padStart(2, '0')}
                  </div>
                  <div className="mt-0.5 text-[11.5px] font-medium text-[#F2EEE8]/88 truncate">
                    {work.title}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
