import React from 'react';
import { MessageCircle } from 'lucide-react';
import { SITE } from '../data/site';

export default function WhatsAppFloat() {
  return (
    <a
      href={SITE.whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Founders Plug on WhatsApp"
      title="Chat on WhatsApp"
      className="group fixed bottom-5 right-5 z-40 flex h-12 items-center gap-0 overflow-hidden rounded-full bg-ink px-3.5 text-white shadow-editorial transition-all duration-300 hover:gap-2.5 hover:bg-lime-plug hover:px-5 hover:text-ink"
    >
      <span className="relative flex h-5 w-5 shrink-0 items-center justify-center">
        <span className="absolute -right-0.5 -top-0.5 flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-lime-plug opacity-75 group-hover:bg-ink" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-lime-plug group-hover:bg-ink" />
        </span>
        <MessageCircle className="h-5 w-5" />
      </span>
      <span className="max-w-0 overflow-hidden whitespace-nowrap text-[11px] font-bold uppercase tracking-[0.12em] opacity-0 transition-all duration-300 group-hover:max-w-[120px] group-hover:opacity-100">
        WhatsApp Us
      </span>
    </a>
  );
}
