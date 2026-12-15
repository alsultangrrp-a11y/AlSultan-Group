'use client';

import React, { useState, useEffect } from 'react';

export default function WhatsAppButton() {
  const [visible, setVisible] = useState(false);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <a
      href="https://wa.me/971504488426"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        position: 'fixed',
        bottom: '28px',
        right: '24px',
        zIndex: 9999,
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
        textDecoration: 'none',
        transform: visible ? 'translateY(0) scale(1)' : 'translateY(40px) scale(0.85)',
        opacity: visible ? 1 : 0,
        transition: 'transform 0.55s cubic-bezier(0.34,1.56,0.64,1), opacity 0.45s ease',
      }}
    >
      {/* CTA Label */}
      <span
        style={{
          background: 'linear-gradient(135deg, rgba(18,18,18,0.92) 0%, rgba(30,28,24,0.88) 100%)',
          backdropFilter: 'blur(14px)',
          WebkitBackdropFilter: 'blur(14px)',
          border: '1px solid rgba(212,175,55,0.35)',
          borderRadius: '50px',
          padding: '8px 16px',
          color: hovered ? '#D4AF37' : 'rgba(255,255,255,0.88)',
          fontSize: '12px',
          fontFamily: 'var(--font-manrope), sans-serif',
          fontWeight: 500,
          letterSpacing: '0.08em',
          textTransform: 'uppercase',
          whiteSpace: 'nowrap',
          boxShadow: hovered
            ? '0 4px 24px rgba(212,175,55,0.22), 0 1px 8px rgba(0,0,0,0.4)'
            : '0 2px 12px rgba(0,0,0,0.35)',
          transform: hovered ? 'translateX(-4px)' : 'translateX(0)',
          opacity: hovered ? 1 : 0.92,
          transition: 'all 0.3s ease',
          pointerEvents: 'none',
        }}
      >
        Chat With Us
      </span>

      {/* WhatsApp Button */}
      <span
        style={{
          width: '58px',
          height: '58px',
          borderRadius: '50%',
          background: hovered
            ? 'linear-gradient(135deg, #1a1a1a 0%, #111 100%)'
            : 'linear-gradient(135deg, #161616 0%, #0e0e0e 100%)',
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          border: hovered
            ? '1.5px solid rgba(212,175,55,0.75)'
            : '1.5px solid rgba(212,175,55,0.35)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: hovered
            ? '0 0 28px rgba(212,175,55,0.45), 0 0 60px rgba(37,211,102,0.18), 0 8px 32px rgba(0,0,0,0.55)'
            : '0 0 16px rgba(212,175,55,0.18), 0 4px 20px rgba(0,0,0,0.45)',
          transform: hovered ? 'scale(1.1)' : 'scale(1)',
          transition: 'all 0.3s cubic-bezier(0.34,1.56,0.64,1)',
          flexShrink: 0,
        }}
      >
        {/* WhatsApp SVG Icon */}
        <svg
          width="28"
          height="28"
          viewBox="0 0 32 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          style={{
            filter: hovered
              ? 'drop-shadow(0 0 6px rgba(37,211,102,0.6))'
              : 'drop-shadow(0 0 3px rgba(37,211,102,0.3))',
            transition: 'filter 0.3s ease',
          }}
        >
          <path
            d="M16 2C8.268 2 2 8.268 2 16c0 2.478.677 4.8 1.854 6.793L2 30l7.42-1.826A13.93 13.93 0 0016 30c7.732 0 14-6.268 14-14S23.732 2 16 2z"
            fill="#25D366"
          />
          <path
            d="M23.5 19.857c-.31-.155-1.833-.904-2.117-.007-.284.897-1.11 1.12-1.9.52-1.56-1.18-2.74-2.65-3.44-4.35-.3-.73.3-1.1.85-1.65.28-.28.35-.58.18-.92l-1.1-2.2c-.28-.56-.6-.48-.85-.48-.22 0-.47-.02-.72-.02-.25 0-.65.09-.99.46-.34.37-1.3 1.27-1.3 3.1s1.33 3.6 1.52 3.85c.18.25 2.6 3.97 6.3 5.57.88.38 1.57.61 2.1.78.88.28 1.68.24 2.31.15.7-.1 2.16-.88 2.47-1.73.3-.85.3-1.58.21-1.73-.09-.15-.34-.24-.64-.39z"
            fill="white"
          />
        </svg>
      </span>
    </a>
  );
}
