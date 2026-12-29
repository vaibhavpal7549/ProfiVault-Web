import React from 'react';
import { Heart } from 'lucide-react';
import { CONFIG } from '../data/config';

type SupportButtonSize = 'sm' | 'md' | 'lg';

interface SupportButtonProps {
  size?: SupportButtonSize;
  label?: string;
  className?: string;
  fullWidth?: boolean;
}

const SIZE_CLASSES: Record<SupportButtonSize, string> = {
  sm: 'px-4 py-2 text-xs gap-1.5',
  md: 'px-6 py-3 text-sm gap-2',
  lg: 'px-8 py-4 text-base gap-2.5',
};

const ICON_SIZE_CLASSES: Record<SupportButtonSize, string> = {
  sm: 'w-3.5 h-3.5',
  md: 'w-4 h-4',
  lg: 'w-5 h-5',
};

export const SupportButton: React.FC<SupportButtonProps> = ({
  size = 'md',
  label = 'Support Us',
  className = '',
  fullWidth = false,
}) => {
  return (
    <a
      href={CONFIG.SUPPORT_US_URL}
      target="_blank"
      rel="noopener noreferrer"
      title="Vaibhav Creates — Building useful things. Powered by your support."
      aria-label="Support Us — Vaibhav Creates: Building useful things. Powered by your support."
      className={`inline-flex items-center justify-center rounded-full bg-[#169b46] hover:bg-[#19b050] active:bg-[#12843b] text-white font-semibold tracking-tight whitespace-nowrap shadow-[0_6px_22px_rgba(22,155,70,0.45)] hover:shadow-[0_8px_28px_rgba(25,176,80,0.6)] transition-all duration-200 transform hover:-translate-y-0.5 active:translate-y-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 ${
        SIZE_CLASSES[size]
      } ${fullWidth ? 'w-full' : ''} ${className}`}
    >
      <span>{label}</span>
      <Heart
        className={`${ICON_SIZE_CLASSES[size]} fill-white text-white shrink-0`}
        aria-hidden="true"
      />
    </a>
  );
};
