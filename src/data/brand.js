// Brand assets and social config
export const brand = {
  name: 'Dropping by Lowg',
  short: 'LOWG',
  logoUrl: '/assets/4mcokdox_ec263d3a-1ccc-4245-84fe-9a1947112077_removalai_preview__1_.png',
  pfpUrl: '/assets/x9bna6aj_imagen_2026-07-24_032711827.png',
  discord: 'https://discord.gg/8GMA6ArGFb',
  twitter: 'https://x.com/LowgFN',
  twitterHandle: '@LowgFN',
  tiktok: 'https://www.tiktok.com/@lowgfn',
  twitch: 'https://www.twitch.tv/lowggfn',
  location: 'Spain',
};

// Manual pfp overrides for specific Twitter handles when unavatar.io returns wrong / stale images
// Keys are lowercase handles (without @)
export const pfpOverrides = {
  asafnr: '/assets/8egt22w3_imagen_2026-07-24_040536972.png',
  repairsfn: '/assets/1vckul96_image.png',
  t3enyfn: '/assets/p361wbjo_imagen_2026-07-24_041949167.png',
  skyszn_: '/assets/4fu5qh70_imagen_2026-07-24_042118881.png',
  pablowingu: '/assets/qxnmzobm_image.png',
  skyjumpftn: '/assets/smr91x7p_image.png',
  gripeyy: '/assets/q0hdzc46_image.png',
};

// Helper to build the best pfp URL for a given Twitter handle
export const getPfp = (handle) => {
  if (!handle) return '';
  const key = handle.toLowerCase().replace(/^@/, '');
  if (pfpOverrides[key]) return pfpOverrides[key];
  return `https://unavatar.io/twitter/${handle}?fallback=false`;
};
