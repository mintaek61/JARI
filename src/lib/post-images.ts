const IMAGE_EXT_PATTERN = /\.(png|jpe?g|gif|webp|svg)$/i;
const RELATIVE_IMAGE_PATTERN = /^(?:\.\/)?[^/\\]+\.(?:png|jpe?g|gif|webp|svg)$/i;

function toPostAssetUrl(slug: string, imagePath: string): string {
  const normalized = imagePath.replace(/^\.\//, '');
  return `/post-assets/${slug}/${normalized}`;
}

function isRelativePostImage(path: string): boolean {
  if (!path || path.startsWith('http://') || path.startsWith('https://')) {
    return false;
  }
  if (path.startsWith('/')) {
    return false;
  }
  return RELATIVE_IMAGE_PATTERN.test(path);
}

/** 마크다운/HTML 본문의 상대 이미지 경로를 post-assets URL로 변환 */
export function rewritePostAssetPaths(content: string, slug: string): string {
  let result = content;

  result = result.replace(
    /!\[([^\]]*)\]\(([^)]+)\)/g,
    (match, alt: string, imagePath: string) => {
      if (!isRelativePostImage(imagePath)) return match;
      return `![${alt}](${toPostAssetUrl(slug, imagePath)})`;
    },
  );

  result = result.replace(
    /(<img\b[^>]*\bsrc=["'])([^"']+)(["'][^>]*>)/gi,
    (match, prefix: string, imagePath: string, suffix: string) => {
      if (!isRelativePostImage(imagePath)) return match;
      return `${prefix}${toPostAssetUrl(slug, imagePath)}${suffix}`;
    },
  );

  return result;
}

export function getPostImageContentType(filePath: string): string {
  const ext = filePath.slice(filePath.lastIndexOf('.')).toLowerCase();
  const types: Record<string, string> = {
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.gif': 'image/gif',
    '.webp': 'image/webp',
    '.svg': 'image/svg+xml',
  };
  return types[ext] ?? 'application/octet-stream';
}

export function isSafePostImageFilename(filename: string): boolean {
  if (!filename || filename === '.' || filename === '..' || filename === 'index.md') {
    return false;
  }
  return IMAGE_EXT_PATTERN.test(filename);
}
