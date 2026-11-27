import { MessageCircle } from 'lucide-react';
import { buildGeneralWhatsAppUrl } from '../data/sweets';

export function FloatingWhatsApp() {
  return (
    <a
      href={buildGeneralWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Order Majid Sweets on WhatsApp"
      title="Order on WhatsApp"
      className="fixed bottom-5 right-5 z-50 inline-flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#FFD60A] text-[#26113D] border-2 border-[#4B1E78] shadow-[0_10px_28px_rgba(38,17,61,0.28)] hover:bg-[#f2c900] hover:scale-105 transition-all duration-200"
    >
      <MessageCircle className="w-6 h-6" aria-hidden="true" />
    </a>
  );
}
