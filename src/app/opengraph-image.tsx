import { createPortfolioOgImageResponse } from '@/lib/og-card';

export const alt =
  'Vivek Kumar (VivekaJee / Vnjvibhash) — Software Developer & Mobile / Backend Architect';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

export default function Image() {
  return createPortfolioOgImageResponse();
}
