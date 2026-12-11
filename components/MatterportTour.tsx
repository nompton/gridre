"use client";

import { useState } from "react";

// Click-to-open Matterport tour. The embed pulls ~0.5 MB of scripts plus the
// 3D model, so it loads only for visitors who ask for it.
export default function MatterportTour({ model, title }: { model: string; title: string }) {
  const [open, setOpen] = useState(false);
  if (open) {
    return (
      <iframe
        title={title}
        width="100%"
        height="480"
        src={`https://my.matterport.com/show/?m=${model}&play=1`}
        frameBorder="0"
        allowFullScreen
        allow="autoplay; fullscreen; web-share; xr-spatial-tracking"
        className="w-full"
      />
    );
  }
  return (
    <div className="flex h-[480px] w-full flex-col items-center justify-center gap-4 bg-neutral-100 px-6 text-center">
      <svg aria-hidden="true" viewBox="0 0 24 24" className="h-10 w-10 text-black/60" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 2 3 7v10l9 5 9-5V7l-9-5Z" />
        <path d="m3 7 9 5 9-5M12 12v10" />
      </svg>
      <p className="max-w-xs text-sm leading-6 text-black/70">Walk through the whole property in 3D, room by room.</p>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="rounded-full bg-black px-5 py-2.5 text-sm font-medium text-white hover:opacity-90"
      >
        open the 3D tour
      </button>
    </div>
  );
}
