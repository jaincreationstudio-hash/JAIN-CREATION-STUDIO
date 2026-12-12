import React from 'react';
import { STUDIO_INFO } from '../data/studioData';

export type SectionId = 'home' | 'projects' | 'gallery' | 'contact';

interface NavbarProps {
  activeSection: SectionId;
  onNavigate: (id: SectionId) => void;
}

const NAV_ITEMS: { id: SectionId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'projects', label: 'Projects' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'contact', label: 'Contact Us' },
];

export const Navbar: React.FC<NavbarProps> = ({ activeSection, onNavigate }) => {
  return (
    <header className="fixed top-0 inset-x-0 z-40">
      {/* Signature Top Burnt-Orange Architectural Band */}
      <div
        aria-hidden="true"
        className="h-[5px] w-full bg-gradient-to-r from-[#C85322] via-[#E8753A] to-[#D45E28]"
      />

      {/* Cohesive Full-Width Architectural Bar */}
      <div className="bg-[#13100E]/90 backdrop-blur-md border-b border-[#F4EFE8]/10">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-8 lg:px-14 h-[62px] sm:h-[68px] flex items-center justify-between gap-4">
          {/* Brand Wordmark */}
          <button
            type="button"
            onClick={() => onNavigate('home')}
            aria-label={`${STUDIO_INFO.firmName} Home`}
            className="flex items-center gap-2.5 text-[#F4EFE8] hover:opacity-90 transition-opacity whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E06B35] rounded-md py-1"
          >
            <span className="w-7 h-7 rounded-[7px] bg-[#E06B35]/15 border border-[#E06B35]/45 flex items-center justify-center shrink-0">
              <svg
                viewBox="0 0 26 14"
                className="w-[18px] h-[10px] text-[#E8753A]"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M1 9c3-5 5-5 8 0s5 5 8 0 5-5 8 0" />
              </svg>
            </span>
            <span className="text-[14px] sm:text-[15.5px] font-semibold tracking-[-0.02em] text-[#F4EFE8]">
              {STUDIO_INFO.firmName}
            </span>
          </button>

          {/* Four Cohesive Tactile Navigation Buttons */}
          <nav
            aria-label="Primary navigation"
            className="flex items-center gap-1.5 sm:gap-2.5"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              const isContact = item.id === 'contact';

              if (isContact) {
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onNavigate(item.id)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`px-3 sm:px-4.5 py-2 rounded-[9px] text-[12px] sm:text-[13px] font-semibold transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E06B35] ${
                      isActive
                        ? 'bg-[#F4EFE8] text-[#13100E] border-[#F4EFE8] shadow-[0_6px_18px_rgba(244,239,232,0.2)]'
                        : 'bg-[#E06B35] text-[#13100E] border-[#E87B44] hover:bg-[#EB7840] shadow-[0_6px_18px_rgba(224,107,53,0.28)]'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              }

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNavigate(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`px-2.5 sm:px-4 py-2 rounded-[9px] text-[12px] sm:text-[13px] font-medium transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E06B35] ${
                    isActive
                      ? 'bg-[#E06B35]/18 text-[#F4EFE8] border-[#E06B35]/70 shadow-[0_4px_14px_rgba(224,107,53,0.16)]'
                      : 'bg-[#1D1815] text-[#F4EFE8]/80 border-[#F4EFE8]/12 hover:bg-[#27211C] hover:text-[#F4EFE8] hover:border-[#F4EFE8]/26'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>
      </div>
    </header>
  );
};
