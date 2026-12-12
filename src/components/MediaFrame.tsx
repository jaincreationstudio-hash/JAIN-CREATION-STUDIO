import React, { useState } from 'react';
import { Building2 } from 'lucide-react';
import { FloorPlanId } from '../data/studioData';
import { FloorPlanCanvas } from './FloorPlanCanvas';

interface MediaFrameProps {
  kind: 'photo' | 'floorplan';
  imageUrl?: string;
  imagePosition?: string;
  floorPlanId?: FloorPlanId;
  alt: string;
  compact?: boolean;
  className?: string;
}

export const MediaFrame: React.FC<MediaFrameProps> = ({
  kind,
  imageUrl,
  imagePosition = '50% 50%',
  floorPlanId,
  alt,
  compact = false,
  className = '',
}) => {
  const [failed, setFailed] = useState(false);

  if (kind === 'floorplan' && floorPlanId) {
    return <FloorPlanCanvas planId={floorPlanId} compact={compact} className={className} />;
  }

  if (!imageUrl || failed) {
    return (
      <div
        className={`w-full h-full flex flex-col items-center justify-center gap-3 bg-[#1F1B17] text-[#8E8277] px-6 text-center ${className}`}
      >
        <Building2 className="w-7 h-7 text-[#C07A58]/70" strokeWidth={1.5} />
        <span className="text-xs tracking-[0.14em] uppercase text-[#F2EEE8]/70">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={imageUrl}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      style={{ objectPosition: imagePosition }}
      className={`w-full h-full object-cover block ${className}`}
      loading="lazy"
    />
  );
};
