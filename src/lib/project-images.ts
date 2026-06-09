const RELATIVE_IMAGE_PATTERN = /^(?:\.\/)?[^/\\]+\.(?:png|jpe?g|gif|webp|svg)$/i;

export function toProjectAssetUrl(slug: string, imagePath: string): string {
  const normalized = imagePath.replace(/^\.\//, '');
  return `/project-assets/${slug}/${normalized}`;
}

export function resolveProjectThumbnail(
  slug: string,
  thumbnail: string | undefined,
): string | undefined {
  if (!thumbnail) return undefined;
  if (
    thumbnail.startsWith('http://') ||
    thumbnail.startsWith('https://') ||
    thumbnail.startsWith('/')
  ) {
    return thumbnail;
  }
  if (!RELATIVE_IMAGE_PATTERN.test(thumbnail)) return undefined;
  return toProjectAssetUrl(slug, thumbnail);
}
