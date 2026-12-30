import React from 'react';
import { MessageSquare } from 'lucide-react';
import { companyData } from '../data/companyData';

export default function WhatsAppWidget() {
  const whatsappUrl = `https://wa.me/${companyData.whatsapp}?text=Hello%20Royal%20Haven%20Realty,%20I%20would%20like%20to%20inquire%20about%20your%20property%20management%20services.`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Message Royal Haven on WhatsApp"
      className="fixed bottom-6 right-6 z-40 inline-flex items-center justify-center gap-2 min-h-[48px] min-w-[48px] px-4 py-3 rounded-full bg-emerald-700 hover:bg-emerald-800 text-white shadow-md transition-colors duration-200"
    >
      <MessageSquare className="w-5 h-5 shrink-0" aria-hidden="true" />
      <span className="hidden sm:inline text-sm font-medium">
        WhatsApp
      </span>
    </a>
  );
}
