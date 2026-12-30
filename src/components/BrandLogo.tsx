export const LOGO_HORIZONTAL_LIGHT = '/assets/logo-horizontal-light.png';
export const LOGO_HORIZONTAL_DARK =
  '/assets/aistudio/10_assinatura_horizontal_proposta_-_Copia_68d7736b.png';
export const BRAND_SYMBOL_M = '/assets/brand-symbol-m.png';

interface BrandLogoProps {
  className?: string;
  forceWhite?: boolean;
  alt?: string;
}

export function BrandLogo({
  className = 'h-9',
  forceWhite = false,
  alt = 'Dr. José Roberto Maranhas — Ortopedia e Traumatologia CRM-MG 16833',
}: BrandLogoProps) {
  if (forceWhite) {
    return (
      <img
        src={LOGO_HORIZONTAL_DARK}
        alt={alt}
        referrerPolicy="no-referrer"
        className={`w-auto aspect-[1479/406] object-contain select-none ${className}`}
      />
    );
  }

  return (
    <span
      className={`relative inline-block aspect-[1479/406] shrink-0 select-none ${className}`}
      role="img"
      aria-label={alt}
    >
      {/* Light theme: official navy & brushed gold signature */}
      <img
        src={LOGO_HORIZONTAL_LIGHT}
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        className="w-full h-full object-contain transition-opacity duration-300 ease-in-out opacity-100 dark:opacity-0"
      />
      {/* Dark theme: official white monochrome signature */}
      <img
        src={LOGO_HORIZONTAL_DARK}
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        className="absolute inset-0 w-full h-full object-contain transition-opacity duration-300 ease-in-out opacity-0 dark:opacity-100"
      />
    </span>
  );
}

export function BrandSymbol({
  className = 'w-6 h-6',
  alt = 'Símbolo Dr. Maranhas',
}: {
  className?: string;
  alt?: string;
}) {
  return (
    <img
      src={BRAND_SYMBOL_M}
      alt={alt}
      referrerPolicy="no-referrer"
      className={`object-contain select-none pointer-events-none ${className}`}
    />
  );
}
