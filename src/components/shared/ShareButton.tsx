"use client";

import { useState } from "react";
import { Share2 } from "lucide-react";

interface ShareButtonProps {
  label: string;
}

export function ShareButton({ label }: ShareButtonProps) {
  const [status, setStatus] = useState("");

  const share = async () => {
    const shareData = { title: document.title, url: window.location.href };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
        setStatus("Shared successfully.");
      } else if (navigator.clipboard) {
        await navigator.clipboard.writeText(shareData.url);
        setStatus("Link copied.");
      } else {
        setStatus("Copy the page address from your browser to share it.");
      }
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") return;
      setStatus("Sharing is unavailable. Copy the page address from your browser.");
    }
  };

  return (
    <div className="flex flex-col items-end gap-1">
      <button type="button" onClick={share} className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-brand-green hover:text-brand-clay transition-colors">
        <Share2 size={14} aria-hidden="true" /> {label}
      </button>
      <span className="text-xs text-gray-500" aria-live="polite">{status}</span>
    </div>
  );
}
