import React from 'react';
import { WHATSAPP_NUMBER } from '../data/siteInfo';

export const WhatsAppButton: React.FC = () => {
  const defaultText = encodeURIComponent('Hi, I am interested in Dreaamzarrow Homes.');
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${defaultText}`;

  return (
    <aside
      aria-label="WhatsApp Contact"
      className="fixed right-6 bottom-[92px] z-40 flex items-center justify-center"
    >
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Dreaamzarrow Homes on WhatsApp"
        className="group relative w-14 h-14 rounded-full bg-[#D4AF6A] text-[#0B0907] flex items-center justify-center shadow-[0_8px_24px_rgba(212,175,106,0.35)] hover:bg-[#E9DCC0] hover:scale-110 active:scale-95 transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF6A]"
      >
        {/* WhatsApp Icon */}
        <svg
          className="w-7 h-7 fill-current transition-transform duration-300 group-hover:rotate-6"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M17.472 14.382c-.301-.15-1.78-.878-2.056-.978-.276-.1-.477-.15-.678.15-.2.301-.778.979-.954 1.18-.176.2-.351.226-.653.075-.301-.15-1.272-.469-2.424-1.496-.895-.799-1.5-1.786-1.676-2.087-.176-.301-.019-.464.132-.614.136-.135.301-.351.452-.527.15-.176.2-.301.301-.502.1-.2.05-.376-.025-.527-.075-.15-.678-1.633-.93-2.241-.244-.593-.493-.512-.678-.522-.175-.008-.376-.01-.577-.01-.2 0-.527.075-.803.376s-1.054 1.03-1.054 2.511 1.079 2.912 1.23 3.113c.15.2 2.123 3.242 5.143 4.548.718.311 1.279.497 1.716.636.721.229 1.377.197 1.895.12.578-.087 1.78-.727 2.031-1.43.251-.703.251-1.305.176-1.43-.075-.126-.276-.201-.577-.351zM12.04 2C6.505 2 2 6.502 2 12.036c0 1.944.557 3.759 1.523 5.302L2 22l4.823-1.488A9.987 9.987 0 0 0 12.04 22c5.534 0 10.038-4.502 10.038-10.036C22.078 6.502 17.574 2 12.04 2zm0 18.23a8.18 8.18 0 0 1-4.22-1.168l-.303-.18-3.13.965.987-3.05-.198-.315A8.17 8.17 0 0 1 3.847 12.036c0-4.52 3.676-8.196 8.193-8.196 4.518 0 8.194 3.676 8.194 8.196 0 4.52-3.676 8.23-8.194 8.23z" />
        </svg>

        {/* Pulse ring animation */}
        <span className="absolute inset-0 rounded-full bg-[#D4AF6A] opacity-30 animate-ping pointer-events-none" />
      </a>
    </aside>
  );
};

export default WhatsAppButton;
