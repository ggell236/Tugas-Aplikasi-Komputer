import React from 'react';
import { PlatformId } from '../../types/pront';

export function ProntMark({ className = 'w-9 h-9' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect x="2" y="2" width="36" height="36" rx="12" fill="#F09DBB" />
      <rect x="7" y="7" width="14" height="14" rx="5" fill="#FBF8CE" />
      <path
        d="M23 13C23 10.7909 24.7909 9 27 9H28C30.2091 9 32 10.7909 32 13V19C32 23.9706 27.9706 28 23 28H15C12.7909 28 11 26.2091 11 24V24"
        stroke="#241B20"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <circle cx="26.5" cy="14.5" r="2.2" fill="#241B20" />
    </svg>
  );
}

export function PlatformGlyph({
  platform,
  className = 'w-4 h-4',
}: {
  platform: PlatformId;
  className?: string;
}) {
  if (platform === 'instagram') {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="1.9" />
        <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.9" />
        <circle cx="17.2" cy="6.8" r="1.1" fill="currentColor" />
      </svg>
    );
  }
  if (platform === 'tiktok') {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <path
          d="M14.5 4V15.2C14.5 17.3 12.8 19 10.7 19C8.6 19 6.9 17.3 6.9 15.2C6.9 13.1 8.6 11.4 10.7 11.4C11.1 11.4 11.5 11.5 11.9 11.6"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
        />
        <path
          d="M14.5 4C15.1 6.2 16.9 7.9 19 8.3"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
        />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <rect x="2.5" y="5.5" width="19" height="13" rx="4" stroke="currentColor" strokeWidth="1.9" />
      <path d="M10.2 9.4L15.4 12L10.2 14.6V9.4Z" fill="currentColor" />
    </svg>
  );
}
