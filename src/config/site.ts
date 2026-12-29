export const SITE = {
  url: 'https://vitormelo.dev',
  name: 'Vitor Melo',
  cv: '/assets/Vitor-Melo-Backend-Developer.pdf',
  whatsapp: 'https://wa.me/447771223604',
} as const;

export type SocialIcon = 'linkedin' | 'instagram' | 'github' | 'youtube';

/** Confirmed official profiles only. Add YouTube here once the channel address is confirmed. */
export const SOCIALS: { name: string; icon: SocialIcon; url: string }[] = [
  { name: 'LinkedIn', icon: 'linkedin', url: 'https://www.linkedin.com/in/vitordutramelo' },
  { name: 'Instagram', icon: 'instagram', url: 'https://instagram.com/vitormelodev' },
  { name: 'GitHub', icon: 'github', url: 'https://github.com/VitorDutraMelo' },
];

/**
 * GoatCounter (free, no cookies). Put the site code here, e.g. 'vitormelo' for vitormelo.goatcounter.com.
 * While it is empty, no analytics code is added to the pages. See docs/DEPLOY.md.
 */
export const GOATCOUNTER_CODE: string = '';
