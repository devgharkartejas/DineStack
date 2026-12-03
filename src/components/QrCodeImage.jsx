import React, { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import { UtensilsCrossed } from 'lucide-react';

export default function QrCodeImage({
  value,
  size = 140,
  alt = 'QR Code',
  showLogo = true,
  tableLabel = '',
  className = '',
}) {
  const [dataUrl, setDataUrl] = useState('');

  useEffect(() => {
    let cancelled = false;
    QRCode.toDataURL(value, {
      width: size,
      margin: 1,
      errorCorrectionLevel: 'H', // Allows center logo while staying scannable
      color: {
        dark: '#124b39',
        light: '#ffffff',
      },
    })
      .then((url) => {
        if (!cancelled) setDataUrl(url);
      })
      .catch(() => {});

    return () => {
      cancelled = true;
    };
  }, [value, size]);

  if (!dataUrl) {
    return (
      <div
        style={{ width: size, height: size }}
        className={`bg-[#f7f8f4] rounded-lg animate-pulse ${className}`}
      />
    );
  }

  return (
    <div className={`inline-flex flex-col items-center ${className}`}>
      <div className="relative inline-block" style={{ width: size, height: size }}>
        <img src={dataUrl} alt={alt} width={size} height={size} className="rounded-lg block" />
        {showLogo && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-7 h-7 rounded-lg bg-[#124b39] text-[#ffdfb3] border-2 border-white shadow-sm grid place-items-center">
              <UtensilsCrossed className="w-3.5 h-3.5" />
            </div>
          </div>
        )}
      </div>
      {tableLabel && (
        <span className="mt-1 px-2 py-0.5 rounded bg-[#124b39] text-[#ffc188] text-[10px] font-bold tracking-wide">
          {tableLabel}
        </span>
      )}
    </div>
  );
}
