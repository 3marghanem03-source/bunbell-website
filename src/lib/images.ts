import supplied from 'virtual:supplied-images';

const RANK = ['avif', 'webp', 'jpg', 'jpeg', 'png', 'svg'];

/** URL of a photo in public/images, by name without extension, or undefined when it was not supplied. */
export function suppliedImage(name: string): string | undefined {
  const matches = supplied.filter((f) => f.replace(/\.\w+$/, '') === name);
  const ext = (f: string) => RANK.indexOf(f.split('.').pop()!.toLowerCase());
  const best = matches.sort((a, b) => ext(a) - ext(b))[0];
  return best && `${import.meta.env.BASE_URL}images/${best}`;
}

/** Expected canvas of every site image. The illustrations use the same size. */
export const imageSize = {
  'hero-burger': [1600, 1200],
  box: [1600, 1200],
  bag: [1600, 1100],
  'layer-bun-bottom': [1600, 1000],
  'layer-patty': [1600, 1000],
  'layer-cheese': [1600, 1000],
  'layer-fresh': [1600, 1000],
  'layer-sauce': [1600, 1000],
  'layer-bun-top': [1600, 1000],
} as const;
export type SiteImage = keyof typeof imageSize;

export const siteImage = (name: SiteImage) => suppliedImage(name) ?? `${import.meta.env.BASE_URL}illustrations/${name}.svg`;
