import React from 'react';
import { MessageCircle } from 'lucide-react';

const WHATSAPP_URL = 'https://wa.me/601165052660';

export default function WhatsAppButton() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="group fixed bottom-5 end-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-ink shadow-lg shadow-[#25D366]/20 transition-transform hover:scale-105"
    >
      <span className="signal-ring absolute inset-0 rounded-full border border-[#25D366]/50" />
      <MessageCircle size={26} className="relative text-white" />
    </a>
  );
}