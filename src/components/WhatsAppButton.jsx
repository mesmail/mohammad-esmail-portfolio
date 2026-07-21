import React from 'react';
import { MessageCircle } from 'lucide-react';
import { useSingle } from '@/lib/entities';

export default function WhatsAppButton() {
  const { data: contact } = useSingle('Contact');
  const num = contact?.whatsapp ? String(contact.whatsapp).replace(/[^\d]/g, '') : '';
  if (!num) return null;

  return (
    <a
      href={`https://wa.me/${num}`}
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
