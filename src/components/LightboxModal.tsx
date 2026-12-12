import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { FloorPlanId } from '../data/studioData';
import { MediaFrame } from './MediaFrame';

export interface LightboxPayload {
  title: string;
  subtitle: string;
  caption: string;
  kind: 'photo' | 'floorplan';
  imageUrl?: string;
  imagePosition?: string;
  floorPlanId?: FloorPlanId;
}

interface LightboxModalProps {
  item: LightboxPayload | null;
  onClose: () => void;
}

export const LightboxModal: React.FC<LightboxModalProps> = ({ item, onClose }) => {
  useEffect(() => {
    if (!item) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#15120F]/92 backdrop-blur-md p-4 sm:p-8"
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-5xl bg-[#1C1814] border border-[#F2EEE8]/14 rounded-[14px] overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 px-5 py-4 border-b border-[#F2EEE8]/10">
          <div className="min-w-0">
            <p className="text-xs text-[#C07A58] tracking-[0.16em] uppercase font-medium truncate">
              {item.subtitle}
            </p>
            <h3 className="text-lg font-medium text-[#F2EEE8] truncate mt-0.5">{item.title}</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close fullscreen preview"
            className="w-10 h-10 rounded-full flex items-center justify-center border border-[#F2EEE8]/16 text-[#F2EEE8]/80 hover:text-[#F2EEE8] hover:border-[#F2EEE8]/35 transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="aspect-[16/10] w-full bg-[#15120F]">
          <MediaFrame
            kind={item.kind}
            imageUrl={item.imageUrl}
            imagePosition={item.imagePosition}
            floorPlanId={item.floorPlanId}
            alt={item.title}
          />
        </div>

        <div className="px-5 py-4 border-t border-[#F2EEE8]/10 bg-[#181411]">
          <p className="text-sm text-[#F2EEE8]/70 leading-relaxed">{item.caption}</p>
        </div>
      </div>
    </div>
  );
};
