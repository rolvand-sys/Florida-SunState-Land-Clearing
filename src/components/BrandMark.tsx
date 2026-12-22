import { resolveAssetUrl } from '../utils/assetUrl';

interface BrandMarkProps {
  size?: 'sm' | 'md' | 'lg';
  variant?: 'dark' | 'light';
}

export function BrandMark({ size = 'md', variant = 'dark' }: BrandMarkProps) {
  const dimensions =
    size === 'sm'
      ? 'h-11 px-2 py-1 rounded-lg'
      : size === 'lg'
        ? 'h-16 px-2.5 py-1.5 rounded-xl'
        : 'h-12 sm:h-14 px-2 py-1 rounded-xl';

  const border =
    variant === 'light'
      ? 'border-[#69714C]/40'
      : 'border-[#A9B7A0]/35';

  return (
    <span
      className={`inline-flex items-center justify-center ${dimensions} bg-[#0D0F0D] border ${border} shadow-sm shrink-0 select-none overflow-hidden`}
      aria-hidden="true"
    >
      <img
        src={resolveAssetUrl('/assets/sunstate/logo.jpg')}
        alt="Florida SunState Land Clearing & Services LLC"
        className="h-full w-auto object-contain"
      />
    </span>
  );
}
